"""Aggregations behind the crime analytics dashboard.

Every function takes a CrimeReport queryset that is already scoped to what the
viewer may see and already filtered, and returns plain lists/dicts the template
can render without further logic.
"""
from django.db.models import Avg, Count, Q
from django.db.models.functions import TruncMonth

AGE_BANDS = [
    ('Under 18', None, 17),
    ('18-24', 18, 24),
    ('25-34', 25, 34),
    ('35-44', 35, 44),
    ('45-54', 45, 54),
    ('55-64', 55, 64),
    ('65-74', 65, 74),
    ('75+', 75, None),
]

GENDER_LABELS = {'F': 'Female', 'M': 'Male', 'X': 'Other'}
GENDER_ORDER = ['F', 'M', 'X']

# Line chart geometry, in SVG user units.
TREND_WIDTH = 720
TREND_HEIGHT = 240
TREND_PAD = {'top': 16, 'right': 56, 'bottom': 28, 'left': 48}


def summary(reports):
    totals = reports.aggregate(
        total=Count('pk'),
        closed=Count('pk', filter=Q(case_closed=True)),
        known_status=Count('pk', filter=Q(case_closed__isnull=False)),
        avg_police=Avg('police_deployed'),
    )
    known = totals['known_status']
    return {
        'total': totals['total'],
        'closure_rate': round(100 * totals['closed'] / known, 1) if known else None,
        'cities': reports.exclude(city='').values('city').distinct().count(),
        'avg_police': round(totals['avg_police'], 1) if totals['avg_police'] else None,
    }


def ranked_counts(reports, field, limit=None, labels=None):
    """Counts per value of `field`, largest first, as bar rows.

    Past `limit`, the remaining values fold into one "Other" row so the chart
    never grows unbounded. `labels` renames raw values for display.
    """
    rows = list(
        reports.exclude(**{field: ''})
        .order_by()
        .values(field)
        .annotate(count=Count('pk'))
        .order_by('-count', field)
    )
    labels = labels or {}
    rows = [
        {'label': labels.get(row[field], row[field]), 'count': row['count']}
        for row in rows
    ]
    if limit and len(rows) > limit:
        rest = rows[limit:]
        rows = rows[:limit] + [{
            'label': f'Other ({len(rest)})',
            'count': sum(row['count'] for row in rest),
            'is_other': True,
        }]
    return _with_bar_widths(rows)


def age_bands(reports):
    aggregates = {}
    for index, (_, low, high) in enumerate(AGE_BANDS):
        condition = Q()
        if low is not None:
            condition &= Q(victim_age__gte=low)
        if high is not None:
            condition &= Q(victim_age__lte=high)
        aggregates[f'band_{index}'] = Count('pk', filter=condition & Q(victim_age__isnull=False))
    counts = reports.aggregate(**aggregates)
    rows = [
        {'label': label, 'count': counts[f'band_{index}']}
        for index, (label, _, _) in enumerate(AGE_BANDS)
    ]
    return _with_bar_widths(rows)


def gender_split(reports):
    counts = dict(
        reports.filter(victim_gender__in=GENDER_ORDER)
        .order_by()
        .values_list('victim_gender')
        .annotate(count=Count('pk'))
    )
    total = sum(counts.values())
    parts = []
    for slot, code in enumerate(GENDER_ORDER, start=1):
        count = counts.get(code, 0)
        share = 100 * count / total if total else 0
        parts.append({
            'code': code,
            'label': GENDER_LABELS[code],
            'count': count,
            'share': round(share, 1),
            'slot': slot,
            # A block narrower than ~8% has no room for its label.
            'show_label': share >= 8,
        })
    return {'total': total, 'parts': parts}


def monthly_trend(reports):
    rows = (
        reports.order_by()
        .annotate(month=TruncMonth('date_reported'))
        .values('month')
        .annotate(count=Count('pk'))
        .order_by('month')
    )
    points = [
        {'month': row['month'], 'count': row['count']}
        for row in rows if row['month'] is not None
    ]
    return _trend_geometry(points)


def _with_bar_widths(rows):
    peak = max((row['count'] for row in rows), default=0)
    for row in rows:
        row['width'] = round(100 * row['count'] / peak, 2) if peak else 0
    return rows


def _nice_ceiling(value, ticks=4):
    """Smallest clean axis maximum >= value, split into `ticks` whole-number steps."""
    if value <= 0:
        return ticks
    raw_step = value / ticks
    magnitude = 10 ** (len(str(int(raw_step))) - 1) if raw_step >= 1 else 1
    for multiplier in (1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10):
        step = multiplier * magnitude
        if step >= raw_step and step == int(step):
            return int(step) * ticks
    return 10 * magnitude * ticks


def _trend_geometry(points):
    if not points:
        return None

    left, top = TREND_PAD['left'], TREND_PAD['top']
    plot_w = TREND_WIDTH - TREND_PAD['left'] - TREND_PAD['right']
    plot_h = TREND_HEIGHT - TREND_PAD['top'] - TREND_PAD['bottom']
    y_max = _nice_ceiling(max(p['count'] for p in points))
    baseline = top + plot_h
    step = plot_w / (len(points) - 1) if len(points) > 1 else 0

    for index, point in enumerate(points):
        point['x'] = round(left + index * step, 1) if len(points) > 1 else left + plot_w / 2
        point['y'] = round(baseline - plot_h * point['count'] / y_max, 1)
        point['label'] = point['month'].strftime('%b %Y')

    line = ' '.join(
        f"{'M' if i == 0 else 'L'}{p['x']},{p['y']}" for i, p in enumerate(points)
    )
    area = f"{line} L{points[-1]['x']},{baseline} L{points[0]['x']},{baseline} Z"

    ticks = [
        {'value': y_max * i // 4, 'y': round(baseline - plot_h * i / 4, 1)}
        for i in range(5)
    ]

    single_year = len({p['month'].year for p in points}) == 1
    x_labels = [
        {'x': p['x'], 'text': p['month'].strftime('%b' if single_year else '%Y')}
        for i, p in enumerate(points)
        if (single_year and i % 2 == 0) or (not single_year and p['month'].month == 1)
    ]
    if not x_labels:
        x_labels = [{'x': points[0]['x'], 'text': points[0]['label']}]

    peak = max(points, key=lambda p: p['count'])
    return {
        'width': TREND_WIDTH,
        'height': TREND_HEIGHT,
        'plot_left': left,
        'plot_right': left + plot_w,
        'plot_width': plot_w,
        'plot_top': top,
        'baseline': baseline,
        'line_path': line,
        'area_path': area,
        'ticks': ticks,
        'x_labels': x_labels,
        'points': points,
        'last': points[-1],
        'peak': peak,
        'hover': [
            {'x': p['x'], 'y': p['y'], 'label': p['label'], 'count': p['count']}
            for p in points
        ],
    }

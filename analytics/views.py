from django.contrib.auth.decorators import login_required
from django.db.models import Max, Min
from django.shortcuts import render

from crime.models import CrimeReport

from . import stats


def visible_reports(user):
    """Same access rule as the reports archive: analysts see every report."""
    if user.has_perm('crime.can_analyse'):
        return CrimeReport.objects.all()
    return CrimeReport.objects.filter(submitted_by=user)


@login_required
def dashboard(request):
    scoped = visible_reports(request.user)

    cities = list(
        scoped.exclude(city='').order_by('city').values_list('city', flat=True).distinct()
    )
    bounds = scoped.aggregate(first=Min('date_reported'), last=Max('date_reported'))
    years = (
        list(range(bounds['last'].year, bounds['first'].year - 1, -1))
        if bounds['first'] else []
    )

    city = request.GET.get('city', '').strip()
    if city not in cities:
        city = ''
    year = request.GET.get('year', '').strip()
    year = int(year) if year.isdigit() and int(year) in years else None

    reports = scoped
    if city:
        reports = reports.filter(city=city)
    if year:
        reports = reports.filter(date_reported__year=year)

    return render(request, 'analytics/dashboard.html', {
        'is_analyst': request.user.has_perm('crime.can_analyse'),
        'cities': cities,
        'years': years,
        'active_city': city,
        'active_year': year,
        'summary': stats.summary(reports),
        'by_city': stats.ranked_counts(reports, 'city', limit=15),
        # The dataset records "no weapon" as the literal value "None".
        'by_weapon': stats.ranked_counts(
            reports, 'weapon_used', labels={'None': 'No weapon'},
        ),
        'by_domain': stats.ranked_counts(reports, 'crime_domain'),
        'by_crime_type': stats.ranked_counts(reports, 'crime_description', limit=10),
        'age_bands': stats.age_bands(reports),
        'gender': stats.gender_split(reports),
        'trend': stats.monthly_trend(reports),
    })

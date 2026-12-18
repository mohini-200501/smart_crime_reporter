import json
import logging
import os
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

from google import genai
import groq
from groq import Groq
# The Interactions API raises its own error classes, separate from genai.errors.
from google.genai import _interactions_errors as interactions_errors
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect, render
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from django.core.exceptions import PermissionDenied
from django.db.models import (
    Case, Count, ExpressionWrapper, IntegerField, Q, Value, When,
)
from django.utils import timezone
from .models import CrimeReport, LegalSection


logger = logging.getLogger(__name__)
ANALYSIS_TIMEOUT_SECONDS = 30
GEMINI_MODEL = 'gemini-3.8-flash'
GROQ_MODEL = 'openai/gpt-oss-120b'
# USE_API in .env picks the AI provider; each one reads its own key.
AI_PROVIDERS = {
    'GEMINI': {'name': 'Gemini', 'key_env': 'GEMINI_API_KEY'},
    'GROQ': {'name': 'Groq', 'key_env': 'GROQ_API_KEY'},
}
DEFAULT_AI_PROVIDER = 'GEMINI'
# How many database candidates the AI compares, and how many matches it keeps.
# Kept small: every candidate adds ~60 prompt tokens to the ranking call.
SIMILAR_CANDIDATE_LIMIT = 20
SIMILAR_DESCRIPTION_CHARS = 150
SIMILAR_RESULT_LIMIT = 5
# At most this many BNS sections are suggested for one report.
LEGAL_SUGGESTION_LIMIT = 4
# Output cap per call (thinking/reasoning tokens count towards it), so one
# call cannot use up the provider's tokens-per-minute limit on its own.
MAX_OUTPUT_TOKENS = {
    'summary': 1500,
    'classify': 600,
    'rank': 2000,
    'sections': 1200,
}
DEFAULT_MAX_OUTPUT_TOKENS = 1500


class AIServiceError(Exception):
    pass


def get_ai_provider():
    """Return the provider named by USE_API ("GEMINI" or "GROQ")."""
    provider = (os.getenv('USE_API') or DEFAULT_AI_PROVIDER).strip().upper()
    if provider not in AI_PROVIDERS:
        raise AIServiceError(
            f'USE_API must be one of {", ".join(AI_PROVIDERS)}, '
            f'not "{provider}".'
        )
    return provider


def get_api_key():
    provider = AI_PROVIDERS[get_ai_provider()]
    api_key = os.getenv(provider['key_env'])
    if not api_key:
        raise AIServiceError(
            f'The {provider["name"]} API key ({provider["key_env"]}) '
            'is not configured.'
        )
    return api_key


def generate_crime_analysis(title, description, location, date_reported):
    api_key = get_api_key()

    prompt = (
        'Analyze the following reported incident for clarity and review. '
        'Summarize only the provided facts, identify information that is '
        'missing or unclear, and suggest neutral follow-up questions. Do not '
        'infer guilt, identify a suspect, or present speculation as fact. '
        'This is an informational summary, not a legal conclusion.\n\n'
        f'Title: {title}\n'
        f'Description: {description}\n'
        f'Location: {location}\n'
        f'Date reported: {date_reported}'
    )

    return call_ai(api_key, prompt, thinking_level='low', label='summary')


def call_ai(
    api_key, prompt, json_schema=None, thinking_level='low', label='ai',
):
    """Send one prompt to the provider chosen by USE_API."""
    print(f"Using AI provider: {get_ai_provider()}")
    if get_ai_provider() == 'GROQ':
        return call_groq(
            api_key, prompt, json_schema, thinking_level, label,
        )
    return call_gemini(api_key, prompt, json_schema, thinking_level, label)


def max_output_tokens(label):
    return MAX_OUTPUT_TOKENS.get(label, DEFAULT_MAX_OUTPUT_TOKENS)


def parse_ai_output(output, json_schema, provider_name):
    if not isinstance(output, str) or not output.strip():
        raise AIServiceError(f'{provider_name} returned an empty analysis.')
    if json_schema is None:
        return output.strip()
    try:
        return json.loads(output)
    except json.JSONDecodeError as error:
        raise AIServiceError(
            f'{provider_name} returned malformed JSON.'
        ) from error


def call_gemini(
    api_key, prompt, json_schema=None, thinking_level='low', label='gemini',
):
    """Send one prompt to Gemini and return its text (or parsed JSON).

    Flash models "think" before answering unless told otherwise, and that
    hidden reasoning is most of the wait. These tasks are simple
    classification and comparison, so a low thinking level is enough.
    """
    request = {
        'model': GEMINI_MODEL,
        'input': prompt,
        'timeout': ANALYSIS_TIMEOUT_SECONDS,
        'generation_config': {
            'thinking_level': thinking_level,
            'max_output_tokens': max_output_tokens(label),
        },
    }
    if json_schema is not None:
        request['response_format'] = {
            'type': 'text',
            'mime_type': 'application/json',
            'schema': json_schema,
        }

    try:
        # No automatic retries: on a rate limit the SDK would otherwise back
        # off and retry for ~30s, leaving the page hanging before failing.
        client = genai.Client(
            api_key=api_key,
            http_options=genai.types.HttpOptions(
                retry_options=genai.types.HttpRetryOptions(attempts=1),
            ),
        )
        started = time.monotonic()
        interaction = client.interactions.create(**request)
    except (TimeoutError, interactions_errors.APITimeoutError) as error:
        raise AIServiceError(
            'Gemini analysis timed out after '
            f'{ANALYSIS_TIMEOUT_SECONDS} seconds. Please try again.'
        ) from error
    except genai.errors.APIError as error:
        raise AIServiceError(
            f'Gemini API returned HTTP {error.code}: '
            f'{error.message or "Unknown API error."}'
        ) from error
    except interactions_errors.RateLimitError as error:
        raise AIServiceError(
            'Gemini usage limit reached for this API key, so the request was '
            'not processed. Wait and try again later, or move the key to a '
            f'paid tier. Details: {error.message}'
        ) from error
    except interactions_errors.APIError as error:
        status = getattr(error, 'status_code', None)
        prefix = f'HTTP {status}' if status else 'an error'
        raise AIServiceError(
            f'Gemini API returned {prefix}: {error.message}'
        ) from error

    usage = getattr(interaction, 'usage', None)
    logger.info(
        'Gemini %s call took %.1fs (input %s, thinking %s, output %s tokens)',
        label,
        time.monotonic() - started,
        getattr(usage, 'total_input_tokens', '?'),
        getattr(usage, 'total_thought_tokens', '?'),
        getattr(usage, 'total_output_tokens', '?'),
    )

    return parse_ai_output(interaction.output_text, json_schema, 'Gemini')


def call_groq(
    api_key, prompt, json_schema=None, thinking_level='low', label='groq',
):
    """Send one prompt to Groq and return its text (or parsed JSON)."""
    request = {
        'model': GROQ_MODEL,
        'messages': [{'role': 'user', 'content': prompt}],
        # gpt-oss models accept low / medium / high, like Gemini's levels.
        'reasoning_effort': thinking_level,
        'max_completion_tokens': max_output_tokens(label),
    }
    if json_schema is not None:
        request['response_format'] = {
            'type': 'json_schema',
            'json_schema': {'name': label, 'schema': json_schema},
        }

    try:
        # Same as Gemini: fail fast on rate limits instead of retrying.
        client = Groq(
            api_key=api_key,
            timeout=ANALYSIS_TIMEOUT_SECONDS,
            max_retries=0,
        )
        started = time.monotonic()
        completion = client.chat.completions.create(**request)
    except (TimeoutError, groq.APITimeoutError) as error:
        raise AIServiceError(
            'Groq analysis timed out after '
            f'{ANALYSIS_TIMEOUT_SECONDS} seconds. Please try again.'
        ) from error
    except groq.RateLimitError as error:
        raise AIServiceError(
            'Groq usage limit reached for this API key, so the request was '
            f'not processed. Wait and try again later. Details: {error.message}'
        ) from error
    except groq.APIStatusError as error:
        raise AIServiceError(
            f'Groq API returned HTTP {error.status_code}: {error.message}'
        ) from error
    except groq.APIError as error:
        raise AIServiceError(
            f'Groq API returned an error: {error.message}'
        ) from error

    usage = getattr(completion, 'usage', None)
    logger.info(
        'Groq %s call took %.1fs (input %s, output %s tokens)',
        label,
        time.monotonic() - started,
        getattr(usage, 'prompt_tokens', '?'),
        getattr(usage, 'completion_tokens', '?'),
    )

    choice = completion.choices[0]
    if choice.finish_reason == 'length':
        raise AIServiceError(
            f'Groq stopped at the {max_output_tokens(label)} token output '
            'limit before finishing. Please try again.'
        )
    return parse_ai_output(choice.message.content, json_schema, 'Groq')


def distinct_values(field):
    return sorted(
        CrimeReport.objects.exclude(**{field: ''})
        .values_list(field, flat=True)
        .distinct()
    )


def extract_case_profile(api_key, report):
    """Map a free-text report onto the dataset's crime types, cities and weapons.

    Reports loaded from the dataset already carry these fields, so the AI is
    only asked for reports that users typed in themselves.
    """
    if report.crime_description and report.city:
        return {
            'crime_types': [report.crime_description],
            'city': report.city,
            'weapon': report.weapon_used,
        }

    crime_types = distinct_values('crime_description')
    cities = distinct_values('city')
    weapons = distinct_values('weapon_used')
    if not crime_types:
        return {'crime_types': [], 'city': '', 'weapon': ''}

    schema = {
        'type': 'object',
        'properties': {
            'crime_types': {
                'type': 'array',
                'items': {'type': 'string', 'enum': crime_types},
                'maxItems': 3,
                'description': 'Most likely crime categories, best first.',
            },
            'city': {
                'type': 'string',
                'enum': cities + ['UNKNOWN'],
                'description': 'Matching city, or UNKNOWN if none fits.',
            },
            'weapon': {
                'type': 'string',
                'enum': weapons + ['UNKNOWN'],
                'description': 'Weapon mentioned, or UNKNOWN if not stated.',
            },
        },
        'required': ['crime_types', 'city', 'weapon'],
    }
    prompt = (
        'Classify this incident report using only the allowed values in the '
        'response schema. Choose the crime categories that best describe the '
        'reported facts. Use UNKNOWN when the city or weapon is not '
        'stated.\n\n'
        f'Title: {report.title}\n'
        f'Description: {report.description}\n'
        f'Location: {report.location}'
    )
    profile = call_ai(
        api_key, prompt, schema, thinking_level='low', label='classify',
    )
    return {
        'crime_types': [
            value for value in profile.get('crime_types', [])
            if value in crime_types
        ],
        'city': profile.get('city') if profile.get('city') in cities else '',
        'weapon': (
            profile.get('weapon') if profile.get('weapon') in weapons else ''
        ),
    }


def find_candidate_cases(report, profile, limit=SIMILAR_CANDIDATE_LIMIT):
    """Pre-filter the database so the AI only compares a small shortlist."""
    if not profile['crime_types'] and not profile['city']:
        return []

    candidates = CrimeReport.objects.exclude(pk=report.pk)
    if profile['crime_types']:
        candidates = candidates.filter(
            crime_description__in=profile['crime_types']
        )
    else:
        candidates = candidates.filter(city=profile['city'])

    # Rank the shortlist: best crime type match, then same city, then weapon.
    score = Value(0)
    if profile['crime_types']:
        score = score + Case(
            When(crime_description=profile['crime_types'][0], then=Value(4)),
            default=Value(0),
        )
    if profile['city']:
        score = score + Case(
            When(city=profile['city'], then=Value(2)), default=Value(0)
        )
    if profile['weapon']:
        score = score + Case(
            When(weapon_used=profile['weapon'], then=Value(1)),
            default=Value(0),
        )
    candidates = candidates.annotate(
        match_score=ExpressionWrapper(score, output_field=IntegerField())
    )
    return list(
        candidates.order_by('-match_score', '-date_reported', '-pk')[:limit]
    )


def describe_case(case):
    def fmt(value):
        return value.strftime('%Y-%m-%d %H:%M') if value else 'unknown'

    status = {True: 'closed', False: 'open'}.get(case.case_closed, 'unknown')
    return (
        f'[case_id={case.pk}] {case.title}\n'
        f'  crime type: {case.crime_description or "unknown"}; '
        f'domain: {case.crime_domain or "unknown"}; '
        f'city: {case.city or case.location or "unknown"}; '
        f'weapon: {case.weapon_used or "unknown"}; '
        f'victim: {case.victim_age or "?"} / {case.victim_gender or "?"}; '
        f'occurred: {fmt(case.time_of_occurrence or case.date_of_occurrence)}; '
        f'reported: {fmt(case.date_reported)}; status: {status}\n'
        f'  description: {case.description[:SIMILAR_DESCRIPTION_CHARS]}'
    )


def rank_similar_cases(api_key, report, candidates):
    """Ask the AI which shortlisted cases resemble the report, and why."""
    if not candidates:
        return []

    schema = {
        'type': 'object',
        'properties': {
            'matches': {
                'type': 'array',
                'maxItems': SIMILAR_RESULT_LIMIT,
                'items': {
                    'type': 'object',
                    'properties': {
                        'case_id': {'type': 'integer'},
                        'similarity_score': {
                            'type': 'integer',
                            'minimum': 0,
                            'maximum': 100,
                        },
                        'matching_points': {
                            'type': 'array',
                            'items': {'type': 'string'},
                            'maxItems': 4,
                        },
                        'reason': {'type': 'string'},
                    },
                    'required': [
                        'case_id', 'similarity_score', 'matching_points',
                        'reason',
                    ],
                },
            },
        },
        'required': ['matches'],
    }
    prompt = (
        'You help crime analysts spot related incidents. Compare the NEW '
        'REPORT with each CANDIDATE CASE and return up to '
        f'{SIMILAR_RESULT_LIMIT} candidates that are genuinely similar, most '
        'similar first. Consider crime type, method, weapon, location, '
        'timing (time of day, date proximity) and victim profile. For each '
        'match give short matching_points (e.g. "Same city: Pune", "Both at '
        'night") and a one or two sentence reason explaining the similarity. '
        'Only use facts present in the data; do not speculate about suspects '
        'or guilt. Use only case_id values from the candidate list. Return an '
        'empty list if nothing is meaningfully similar.\n\n'
        'NEW REPORT\n'
        f'{describe_case(report)}\n'
        f'  location: {report.location}\n\n'
        'CANDIDATE CASES\n'
        + '\n'.join(describe_case(case) for case in candidates)
    )
    result = call_ai(
        api_key, prompt, schema, thinking_level='low', label='rank',
    )

    candidate_ids = {case.pk for case in candidates}
    matches, seen = [], set()
    for match in result.get('matches', []):
        case_id = match.get('case_id')
        if case_id not in candidate_ids or case_id in seen:
            continue
        seen.add(case_id)
        try:
            score = max(0, min(100, int(match.get('similarity_score', 0))))
        except (TypeError, ValueError):
            score = 0
        matches.append({
            'case_id': case_id,
            'similarity_score': score,
            'matching_points': [
                str(point) for point in match.get('matching_points', [])
            ][:4],
            'reason': str(match.get('reason', '')).strip(),
        })
    matches.sort(key=lambda match: match['similarity_score'], reverse=True)
    return matches[:SIMILAR_RESULT_LIMIT]


def find_similar_cases(report):
    api_key = get_api_key()
    profile = extract_case_profile(api_key, report)
    candidates = find_candidate_cases(report, profile)
    return rank_similar_cases(api_key, report, candidates)


def load_similar_cases(report, user):
    """Join stored AI matches with the current database rows."""
    matches = report.similar_cases or []
    cases = CrimeReport.objects.in_bulk(
        [match['case_id'] for match in matches]
    )
    is_analyst = user.has_perm('crime.can_analyse')
    results = []
    for match in matches:
        case = cases.get(match['case_id'])
        if case is None:
            continue
        results.append({
            **match,
            'case': case,
            'can_open': is_analyst or case.submitted_by_id == user.pk,
        })
    return results


def suggest_legal_sections(report, catalogue):
    """Ask the AI which BNS sections from our catalogue may apply to a report.

    The response schema only allows section numbers from `catalogue`, so
    The AI cannot invent a section; anything else it returns is dropped.
    `catalogue` is loaded by the caller, so this function makes no database
    queries and is safe to run in a worker thread.
    """
    if not catalogue:
        return []
    api_key = get_api_key()
    numbers = [section.section_number for section in catalogue]

    schema = {
        'type': 'object',
        'properties': {
            'sections': {
                'type': 'array',
                'maxItems': LEGAL_SUGGESTION_LIMIT,
                'items': {
                    'type': 'object',
                    'properties': {
                        'section_number': {'type': 'string', 'enum': numbers},
                        'reason': {'type': 'string'},
                    },
                    'required': ['section_number', 'reason'],
                },
            },
        },
        'required': ['sections'],
    }
    catalogue_text = '\n'.join(
        f'BNS {section.section_number}'
        f'{f" (old IPC {section.ipc_section})" if section.ipc_section else ""}'
        f': {section.title}'
        for section in catalogue
    )
    prompt = (
        'You help crime analysts with a first reading of an incident report. '
        'From the CATALOGUE of Bharatiya Nyaya Sanhita (BNS) sections below, '
        f'pick up to {LEGAL_SUGGESTION_LIMIT} sections that may be relevant to '
        'the reported facts, most relevant first. Where the catalogue has both '
        'a definition section and its punishment section, prefer the '
        'punishment section. For each, give a one sentence reason that points '
        'to the specific reported fact it relates to. Base this only on the '
        'facts given: do not assume facts that are not stated, do not decide '
        'guilt, and return an empty list if the facts are too vague. These '
        'are suggestions for a human reviewer, not legal advice.\n\n'
        'REPORT\n'
        f'Title: {report.title}\n'
        f'Description: {report.description}\n'
        f'Location: {report.location}\n'
        f'Crime type: {report.crime_description or "not recorded"}\n'
        f'Weapon: {report.weapon_used or "not recorded"}\n'
        f'Crime domain: {report.crime_domain or "not recorded"}\n\n'
        'CATALOGUE\n'
        f'{catalogue_text}'
    )
    result = call_ai(
        api_key, prompt, schema, thinking_level='low', label='sections',
    )

    allowed = set(numbers)
    suggestions, seen = [], set()
    for item in result.get('sections', []):
        number = str(item.get('section_number', '')).strip()
        if number not in allowed or number in seen:
            continue
        seen.add(number)
        suggestions.append({
            'section_number': number,
            'reason': str(item.get('reason', '')).strip(),
        })
    return suggestions[:LEGAL_SUGGESTION_LIMIT]


def load_suggested_sections(report):
    """Join stored suggestions with the current LegalSection rows."""
    suggestions = report.suggested_sections or []
    sections = LegalSection.objects.in_bulk(
        [item['section_number'] for item in suggestions],
        field_name='section_number',
    )
    return [
        {**item, 'section': sections[item['section_number']]}
        for item in suggestions
        if item['section_number'] in sections
    ]


def home(request):
    return render(request, 'crime/home.html')


def about(request):
    return render(request, 'crime/about.html')


def legal_sections(request):
    search_query = request.GET.get('q', '').strip()
    category = request.GET.get('category', '').strip()
    category_labels = dict(LegalSection.CATEGORY_CHOICES)
    if category not in category_labels:
        category = ''

    all_sections = LegalSection.objects.all()
    sections = all_sections
    if search_query:
        sections = sections.filter(
            Q(section_number__iexact=search_query)
            | Q(ipc_section__icontains=search_query)
            | Q(title__icontains=search_query)
            | Q(description__icontains=search_query)
        )
    if category:
        sections = sections.filter(category=category)

    grouped = {}
    for section in sections:
        grouped.setdefault(section.category, []).append(section)

    counts = dict(
        all_sections.order_by().values_list('category').annotate(total=Count('pk'))
    )

    return render(request, 'crime/legal_sections.html', {
        'search_query': search_query,
        'active_category': category,
        'categories': [
            {'key': key, 'label': label, 'count': counts.get(key, 0)}
            for key, label in LegalSection.CATEGORY_CHOICES
        ],
        'groups': [
            {'key': key, 'label': label, 'sections': grouped[key]}
            for key, label in LegalSection.CATEGORY_CHOICES
            if key in grouped
        ],
        'result_count': sum(len(items) for items in grouped.values()),
        'total_sections': all_sections.count(),
        'new_in_bns_count': all_sections.filter(ipc_section='').count(),
    })


@login_required
def reports(request):
    search_query = request.GET.get('q', '').strip()
    city_filter = request.GET.get('city', '').strip()
    case_status = request.GET.get('case_status', '').strip()

    visible_reports = CrimeReport.objects.visible_to(request.user)
    report_list = visible_reports

    if search_query:
        report_list = report_list.filter(
            Q(title__icontains=search_query)
            | Q(description__icontains=search_query)
            | Q(location__icontains=search_query)
            | Q(city__icontains=search_query)
            | Q(crime_description__icontains=search_query)
            | Q(weapon_used__icontains=search_query)
            | Q(crime_domain__icontains=search_query)
        )

    if city_filter:
        report_list = report_list.filter(city=city_filter)

    if case_status == 'open':
        report_list = report_list.filter(case_closed=False)
    elif case_status == 'closed':
        report_list = report_list.filter(case_closed=True)
    elif case_status == 'unknown':
        report_list = report_list.filter(case_closed__isnull=True)
    else:
        case_status = ''

    report_list = report_list.order_by('-date_reported', '-pk')
    paginator = Paginator(report_list, 10)
    page_obj = paginator.get_page(request.GET.get('page'))

    def page_url(page_number):
        query_params = request.GET.copy()
        query_params['page'] = page_number
        return f'?{query_params.urlencode()}'

    return render(request, 'crime/report.html', {
        'page_obj': page_obj,
        'search_query': search_query,
        'city_filter': city_filter,
        'case_status': case_status,
        'cities': visible_reports.exclude(city='').values_list(
            'city', flat=True
        ).distinct().order_by('city'),
        'previous_url': page_url(page_obj.previous_page_number())
        if page_obj.has_previous() else None,
        'next_url': page_url(page_obj.next_page_number())
        if page_obj.has_next() else None,
    })


@login_required
def report_form(request):

    if request.method == 'POST':

        title = request.POST.get('title', '').strip()
        description = request.POST.get('description', '').strip()
        location = request.POST.get('location', '').strip()
        date_reported = request.POST.get('date_reported', '').strip()
        try:
            parsed_date_reported = datetime.strptime(
                date_reported, '%Y-%m-%d'
            )
        except ValueError:
            return render(request, 'crime/report_form.html', {
                'form_data': request.POST,
                'date_error': 'Enter a valid date.',
            })

        if parsed_date_reported.date() > timezone.localdate():
            return render(request, 'crime/report_form.html', {
                'form_data': request.POST,
                'date_error': 'Date reported cannot be in the future.',
            })

        parsed_date_reported = timezone.make_aware(parsed_date_reported)

        report = CrimeReport.objects.create(
            title=title,
            description=description,
            location=location,
            date_reported=parsed_date_reported,
            submitted_by=request.user,
        )

        return redirect('report_detail', slug=report.get_url_slug())

    return render(request, 'crime/report_form.html')


@login_required
def report_detail(request, slug):
    try:
        report_id = int(slug.rsplit('-', 1)[1])
    except (IndexError, ValueError) as error:
        raise Http404 from error

    report = get_object_or_404(
        CrimeReport.objects.visible_to(request.user), pk=report_id,
    )

    if slug != report.get_url_slug():
        return redirect('report_detail', slug=report.get_url_slug())

    analysis_error = None
    similar_cases_error = None
    legal_sections_error = None

    if request.method == 'POST':
        if not request.user.has_perm('crime.can_analyse'):
            raise PermissionDenied
        # The summary and the section suggestions need no database access
        # (the catalogue is loaded here first), so they run alongside the
        # similar-case search to keep the wait short.
        catalogue = list(LegalSection.objects.all())
        with ThreadPoolExecutor(max_workers=2) as executor:
            summary_future = executor.submit(
                generate_crime_analysis,
                report.title,
                report.description,
                report.location,
                report.date_reported,
            )
            sections_future = executor.submit(
                suggest_legal_sections, report, catalogue,
            )
            try:
                report.similar_cases = find_similar_cases(report)
                report.save(update_fields=['similar_cases'])
            except AIServiceError as error:
                logger.warning('Similar case search unavailable: %s', error)
                similar_cases_error = str(error)
            try:
                report.analysis = summary_future.result()
                report.save(update_fields=['analysis'])
            except AIServiceError as error:
                logger.warning('Crime analysis unavailable: %s', error)
                analysis_error = str(error)
            try:
                report.suggested_sections = sections_future.result()
                report.save(update_fields=['suggested_sections'])
            except AIServiceError as error:
                logger.warning('Legal section suggestions unavailable: %s', error)
                legal_sections_error = str(error)

    return render(request, 'crime/report_detail.html', {
        'report': report,
        'analysis_error': analysis_error,
        'similar_cases': load_similar_cases(report, request.user),
        'similar_cases_error': similar_cases_error,
        'suggested_sections': load_suggested_sections(report),
        'legal_sections_error': legal_sections_error,
        'can_analyse': request.user.has_perm('crime.can_analyse'),
    })

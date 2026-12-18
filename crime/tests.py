import os
from io import StringIO
from datetime import timedelta
from unittest.mock import MagicMock, patch

from django.core.management import call_command
from django.test import TestCase
from django.contrib.auth.models import Group, User
from django.utils import timezone
from google import genai

from .models import CrimeReport, LegalSection
from .views import (
    AIServiceError,
    load_suggested_sections,
    suggest_legal_sections,
    find_candidate_cases,
    find_similar_cases,
    generate_crime_analysis,
)


class LoginViewTests(TestCase):
    def test_about_page_is_rendered(self):
        response = self.client.get('/about/')

        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'crime/about.html')
        self.assertContains(response, 'About the platform')
        self.assertContains(response, 'Responsible use')

    def test_login_page_is_rendered(self):
        response = self.client.get('/login/')

        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'crime/login.html')
        self.assertContains(response, 'Welcome back')

    def test_authenticated_user_is_redirected_away_from_login(self):
        user = User.objects.create_user(
            username='officer',
            password='secure-pass-123',
        )
        self.client.force_login(user)

        response = self.client.get('/login/')

        self.assertRedirects(response, '/')

    def test_valid_credentials_redirect_to_home(self):
        User.objects.create_user(username='officer', password='secure-pass-123')

        response = self.client.post('/login/', {
            'username': 'officer',
            'password': 'secure-pass-123',
        })

        self.assertRedirects(response, '/')

    def test_invalid_credentials_show_an_error(self):
        response = self.client.post('/login/', {
            'username': 'officer',
            'password': 'incorrect',
        })

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Please enter a correct username and password')

    def test_unauthorized_users_are_redirected_from_reports(self):
        response = self.client.get('/reports/')

        self.assertRedirects(
            response,
            '/login/?next=/reports/',
            fetch_redirect_response=False,
        )

    def test_unauthorized_users_are_redirected_from_report_submission(self):
        response = self.client.get('/report/')

        self.assertRedirects(
            response,
            '/login/?next=/report/',
            fetch_redirect_response=False,
        )

    def test_unauthorized_users_cannot_submit_a_report(self):
        response = self.client.post('/report/', {
            'title': 'Theft',
            'description': 'A phone was stolen.',
            'location': 'Mumbai',
            'date_reported': '2026-11-26',
        })

        self.assertRedirects(
            response,
            '/login/?next=/report/',
            fetch_redirect_response=False,
        )
        self.assertEqual(CrimeReport.objects.count(), 0)


class GeminiClientTests(TestCase):
    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_analysis_uses_gemini_sdk(self, client_factory):
        client = client_factory.return_value
        client.interactions.create.return_value.output_text = 'Review summary'

        analysis = generate_crime_analysis(
            'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
        )

        self.assertEqual(analysis, 'Review summary')
        self.assertEqual(client_factory.call_args.kwargs['api_key'], 'test-key')
        request = client.interactions.create.call_args.kwargs
        self.assertEqual(request['model'], 'gemini-3.8-flash')
        self.assertEqual(request['timeout'], 30)
        self.assertIn('A phone was stolen.', request['input'])

    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_analysis_timeout_is_reported_clearly(self, client_factory):
        client_factory.return_value.interactions.create.side_effect = TimeoutError

        with self.assertRaisesRegex(AIServiceError, 'timed out after 30 seconds'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )

    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_sdk_api_error_is_reported_with_details(self, client_factory):
        client_factory.return_value.interactions.create.side_effect = (
            genai.errors.ClientError(
                404, {'error': {'message': 'Model not found'}}
            )
        )

        with self.assertRaisesRegex(
            AIServiceError, 'HTTP 404: Model not found'
        ):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )


class ReportsViewTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='reports-officer',
            password='secure-pass-123',
        )
        self.client.force_login(self.user)

    def create_report(self, title, **kwargs):
        return CrimeReport.objects.create(
            title=title,
            description=kwargs.pop('description', 'Incident details'),
            location=kwargs.pop('location', 'Unknown'),
            date_reported=timezone.now(),
            submitted_by=self.user,
            **kwargs,
        )

    def test_search_and_filters_can_be_combined(self):
        matching_report = self.create_report(
            'Incident report',
            crime_description='Stolen smartphone',
            city='Mumbai',
            case_closed=False,
        )
        self.create_report(
            'Another report',
            crime_description='Stolen smartphone',
            city='Delhi',
            case_closed=False,
        )
        self.create_report(
            'Closed report',
            crime_description='Stolen smartphone',
            city='Mumbai',
            case_closed=True,
        )

        response = self.client.get('/reports/', {
            'q': 'smartphone',
            'city': 'Mumbai',
            'case_status': 'open',
        })

        self.assertEqual(response.status_code, 200)
        self.assertEqual(list(response.context['page_obj'].object_list), [matching_report])

    def test_pagination_preserves_active_search_filter(self):
        for index in range(12):
            self.create_report(f'Report {index}', description='Searchable report')

        response = self.client.get('/reports/', {'q': 'Searchable'})

        self.assertEqual(response.context['page_obj'].paginator.count, 12)
        self.assertEqual(len(response.context['page_obj'].object_list), 10)
        self.assertIn('q=Searchable', response.context['next_url'])

        next_page = self.client.get(f"/reports/{response.context['next_url']}")
        self.assertEqual(next_page.context['page_obj'].number, 2)
        self.assertEqual(len(next_page.context['page_obj'].object_list), 2)

    def test_report_archive_excludes_other_users_reports(self):
        own_report = self.create_report('Own report')
        other_user = User.objects.create_user(
            username='other-officer',
            password='secure-pass-123',
        )
        CrimeReport.objects.create(
            title='Other report',
            description='Incident details',
            location='Unknown',
            date_reported=timezone.now(),
            submitted_by=other_user,
        )

        response = self.client.get('/reports/')

        self.assertEqual(list(response.context['page_obj'].object_list), [own_report])


class ReportFormGeminiTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='form-officer',
            password='secure-pass-123',
        )
        analyser_group = Group.objects.get(name='canAnalyse')
        self.user.groups.add(analyser_group)
        self.client.force_login(self.user)

    def test_future_reported_date_is_rejected(self):
        future_date = (timezone.localdate() + timedelta(days=1)).isoformat()

        response = self.client.post('/report/', {
            'title': 'Theft',
            'description': 'A phone was stolen.',
            'location': 'Mumbai',
            'date_reported': future_date,
        })

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Date reported cannot be in the future.')
        self.assertContains(
            response,
            f'max="{timezone.localdate().isoformat()}"',
        )
        self.assertEqual(CrimeReport.objects.count(), 0)

    def test_invalid_reported_date_is_rejected(self):
        response = self.client.post('/report/', {
            'title': 'Theft',
            'description': 'A phone was stolen.',
            'location': 'Mumbai',
            'date_reported': 'not-a-date',
        })

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Enter a valid date.')
        self.assertEqual(CrimeReport.objects.count(), 0)

    def test_post_saves_report_without_running_analysis(self):
        with patch(
            'crime.views.generate_crime_analysis',
            return_value='Review summary',
        ) as analyze:
            response = self.client.post('/report/', {
                'title': 'Theft',
                'description': 'A phone was stolen.',
                'location': 'Mumbai',
                'date_reported': '2026-11-26',
            })

        report = CrimeReport.objects.get()
        self.assertRedirects(response, f'/report/{report.get_url_slug()}/')
        self.assertEqual(CrimeReport.objects.count(), 1)
        self.assertEqual(report.analysis, '')
        analyze.assert_not_called()

    def test_detail_page_has_separate_analyze_action(self):
        report = CrimeReport.objects.create(
            title='Theft',
            description='A phone was stolen.',
            location='Mumbai',
            date_reported=timezone.now(),
            submitted_by=self.user,
        )

        with patch('crime.views.generate_crime_analysis') as analyze:
            response = self.client.get(f'/report/{report.get_url_slug()}/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Analyze report')
        analyze.assert_not_called()

    def test_analyze_action_persists_result_on_report_detail(self):
        report = CrimeReport.objects.create(
            title='Theft',
            description='A phone was stolen.',
            location='Mumbai',
            date_reported=timezone.now(),
            submitted_by=self.user,
        )

        with patch(
            'crime.views.generate_crime_analysis',
            return_value='Review summary',
        ) as analyze:
            response = self.client.post(f'/report/{report.get_url_slug()}/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Review summary')
        report.refresh_from_db()
        self.assertEqual(report.analysis, 'Review summary')
        analyze.assert_called_once_with(
            'Theft', 'A phone was stolen.', 'Mumbai', report.date_reported
        )

    def test_gemini_failure_keeps_report_and_shows_error(self):
        report = CrimeReport.objects.create(
            title='Theft',
            description='A phone was stolen.',
            location='Mumbai',
            date_reported=timezone.now(),
            submitted_by=self.user,
        )
        with patch(
            'crime.views.generate_crime_analysis',
            side_effect=AIServiceError('Gemini is unavailable'),
        ):
            response = self.client.post(f'/report/{report.get_url_slug()}/')

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Gemini is unavailable')
        self.assertEqual(CrimeReport.objects.count(), 1)

    def test_user_without_permission_cannot_analyse_report(self):
        report = CrimeReport.objects.create(
            title='Theft',
            description='A phone was stolen.',
            location='Mumbai',
            date_reported=timezone.now(),
            submitted_by=self.user,
        )
        self.user.groups.clear()

        response = self.client.post(f'/report/{report.get_url_slug()}/')

        self.assertEqual(response.status_code, 403)
        report.refresh_from_db()
        self.assertEqual(report.analysis, '')

    def test_user_cannot_open_another_users_report(self):
        self.user.groups.clear()
        other_user = User.objects.create_user(
            username='another-officer',
            password='secure-pass-123',
        )
        report = CrimeReport.objects.create(
            title='Private report',
            description='Incident details',
            location='Mumbai',
            date_reported=timezone.now(),
            submitted_by=other_user,
        )

        response = self.client.get(f'/report/{report.get_url_slug()}/')

        self.assertEqual(response.status_code, 404)


class SimilarCasesTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='similar-officer',
            password='secure-pass-123',
        )
        self.user.groups.add(Group.objects.get(name='canAnalyse'))
        self.client.force_login(self.user)

    def create_case(self, title, **kwargs):
        return CrimeReport.objects.create(
            title=title,
            description=kwargs.pop('description', title),
            location=kwargs.pop('location', kwargs.get('city', 'Unknown')),
            date_reported=timezone.now(),
            **kwargs,
        )

    def test_candidates_rank_type_then_city_then_weapon(self):
        report = self.create_case('New', submitted_by=self.user)
        best = self.create_case(
            'Pune robbery knife', crime_description='ROBBERY',
            city='Pune', weapon_used='Knife',
        )
        same_city = self.create_case(
            'Pune robbery', crime_description='ROBBERY', city='Pune',
            weapon_used='Firearm',
        )
        other_city = self.create_case(
            'Delhi robbery', crime_description='ROBBERY', city='Delhi',
        )
        self.create_case(
            'Pune fraud', crime_description='FRAUD', city='Pune',
        )

        candidates = find_candidate_cases(report, {
            'crime_types': ['ROBBERY'], 'city': 'Pune', 'weapon': 'Knife',
        })

        self.assertEqual(candidates, [best, same_city, other_city])

    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.call_ai')
    def test_similar_cases_drop_ids_gemini_was_not_given(self, call_gemini):
        report = self.create_case(
            'Phone snatched near station',
            description='Two men on a bike snatched my phone at knifepoint.',
            location='Pune station',
            submitted_by=self.user,
        )
        match = self.create_case(
            'Report 7: ROBBERY', crime_description='ROBBERY', city='Pune',
            weapon_used='Knife',
        )
        call_gemini.side_effect = [
            {'crime_types': ['ROBBERY'], 'city': 'Pune', 'weapon': 'Knife'},
            {'matches': [
                {'case_id': 99999, 'similarity_score': 90,
                 'matching_points': ['x'], 'reason': 'invented'},
                {'case_id': match.pk, 'similarity_score': 140,
                 'matching_points': ['Same city: Pune', 'Knife used'],
                 'reason': 'Both are knife robberies in Pune.'},
            ]},
        ]

        results = find_similar_cases(report)

        self.assertEqual(results, [{
            'case_id': match.pk,
            'similarity_score': 100,
            'matching_points': ['Same city: Pune', 'Knife used'],
            'reason': 'Both are knife robberies in Pune.',
        }])
        rank_prompt = call_gemini.call_args_list[1].args[1]
        self.assertIn(f'case_id={match.pk}', rank_prompt)
        self.assertIn('knifepoint', rank_prompt)

    def test_analyze_shows_similar_cases_with_reasons(self):
        report = self.create_case('Theft', submitted_by=self.user)
        other = self.create_case(
            'Report 5: ROBBERY', crime_description='ROBBERY', city='Pune',
        )
        with patch(
            'crime.views.generate_crime_analysis', return_value='Summary',
        ), patch('crime.views.find_similar_cases', return_value=[{
            'case_id': other.pk, 'similarity_score': 82,
            'matching_points': ['Same city: Pune'],
            'reason': 'Both happened in Pune at night.',
        }]):
            response = self.client.post(f'/report/{report.get_url_slug()}/')

        self.assertContains(response, 'Report 5: ROBBERY')
        self.assertContains(response, '82% match')
        self.assertContains(response, 'Both happened in Pune at night.')
        report.refresh_from_db()
        self.assertEqual(report.similar_cases[0]['case_id'], other.pk)

        # Saved matches still show on a later visit.
        response = self.client.get(f'/report/{report.get_url_slug()}/')
        self.assertContains(response, 'Both happened in Pune at night.')

    def test_similar_case_failure_still_saves_summary(self):
        report = self.create_case('Theft', submitted_by=self.user)
        with patch(
            'crime.views.generate_crime_analysis', return_value='Summary',
        ), patch(
            'crime.views.find_similar_cases',
            side_effect=AIServiceError('Similar search failed'),
        ):
            response = self.client.post(f'/report/{report.get_url_slug()}/')

        self.assertContains(response, 'Similar search failed')
        report.refresh_from_db()
        self.assertEqual(report.analysis, 'Summary')


class InteractionsErrorTests(TestCase):
    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_interactions_bad_request_becomes_gemini_error(self, client_factory):
        import httpx2 as httpx
        from google.genai import _interactions_errors

        request = httpx.Request('POST', 'https://example.test')
        response = httpx.Response(400, request=request)
        client_factory.return_value.interactions.create.side_effect = (
            _interactions_errors.BadRequestError(
                'Bad schema', response=response, body=None,
            )
        )

        with self.assertRaisesRegex(AIServiceError, 'HTTP 400: Bad schema'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )

    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_json_request_does_not_send_v1beta_only_fields(self, client_factory):
        from .views import call_gemini

        client = client_factory.return_value
        client.interactions.create.return_value.output_text = '{"ok": true}'

        self.assertEqual(
            call_gemini('test-key', 'prompt', {'type': 'object'}), {'ok': True}
        )
        request = client.interactions.create.call_args.kwargs
        self.assertNotIn('response_mime_type', request)
        self.assertEqual(request['response_format']['mime_type'], 'application/json')



class AnalystVisibilityTests(TestCase):
    def setUp(self):
        self.analyst = User.objects.create_user(
            username='analyst', password='secure-pass-123',
        )
        self.analyst.groups.add(Group.objects.get(name='canAnalyse'))
        self.other_user = User.objects.create_user(
            username='reporter', password='secure-pass-123',
        )
        self.others_report = CrimeReport.objects.create(
            title='Reporter case', description='Details', location='Pune',
            city='Pune', date_reported=timezone.now(),
            submitted_by=self.other_user,
        )
        self.unowned_report = CrimeReport.objects.create(
            title='Dataset case', description='Details', location='Delhi',
            city='Delhi', date_reported=timezone.now(),
        )
        self.client.force_login(self.analyst)

    def test_analyst_report_list_shows_every_report(self):
        response = self.client.get('/reports/')

        self.assertEqual(
            set(response.context['page_obj'].object_list),
            {self.others_report, self.unowned_report},
        )
        self.assertEqual(list(response.context['cities']), ['Delhi', 'Pune'])

    def test_analyst_can_open_another_users_report(self):
        response = self.client.get(
            f'/report/{self.others_report.get_url_slug()}/'
        )

        self.assertEqual(response.status_code, 200)

    def test_similar_cases_link_to_other_users_reports_for_analyst(self):
        own = CrimeReport.objects.create(
            title='Analyst case', description='Details', location='Pune',
            date_reported=timezone.now(), submitted_by=self.analyst,
            similar_cases=[{
                'case_id': self.others_report.pk, 'similarity_score': 70,
                'matching_points': [], 'reason': 'Same city.',
            }],
        )

        response = self.client.get(f'/report/{own.get_url_slug()}/')

        self.assertContains(
            response, f'href="/report/{self.others_report.get_url_slug()}/"'
        )


class RateLimitTests(TestCase):
    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_rate_limit_is_reported_without_retrying(self, client_factory):
        import httpx2 as httpx
        from google.genai import _interactions_errors

        request = httpx.Request('POST', 'https://example.test')
        response = httpx.Response(429, request=request)
        client_factory.return_value.interactions.create.side_effect = (
            _interactions_errors.RateLimitError(
                'limit: 20 requests per day', response=response, body=None,
            )
        )

        with self.assertRaisesRegex(AIServiceError, 'usage limit reached'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )
        options = client_factory.call_args.kwargs['http_options']
        self.assertEqual(options.retry_options.attempts, 1)


class LegalSectionsTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('load_legal_sections', stdout=StringIO())

    def test_loader_imports_every_section_and_is_idempotent(self):
        total = LegalSection.objects.count()
        self.assertGreater(total, 0)

        call_command('load_legal_sections', stdout=StringIO())

        self.assertEqual(LegalSection.objects.count(), total)

    def test_sections_sort_numerically_not_alphabetically(self):
        numbers = list(LegalSection.objects.values_list('section_sort', flat=True))
        self.assertEqual(numbers, sorted(numbers))
        self.assertEqual(LegalSection.objects.get(section_number='61').section_sort, 61)

    def test_page_is_public_and_groups_sections_by_category(self):
        response = self.client.get('/legal-sections/')

        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'crime/legal_sections.html')
        self.assertContains(response, 'Offences Against Property')
        self.assertContains(response, 'BNS 103')
        self.assertContains(response, 'For reference only')
        self.assertEqual(response.context['result_count'], LegalSection.objects.count())

    def test_search_by_old_ipc_number_finds_bns_section(self):
        response = self.client.get('/legal-sections/', {'q': '302'})

        sections = [s for g in response.context['groups'] for s in g['sections']]
        self.assertIn('103', [s.section_number for s in sections])
        self.assertContains(response, 'Old IPC 302')

    def test_category_filter_limits_results(self):
        response = self.client.get('/legal-sections/', {'category': 'property'})

        groups = response.context['groups']
        self.assertEqual([g['key'] for g in groups], ['property'])
        self.assertNotContains(response, 'BNS 103')

    def test_unknown_category_is_ignored(self):
        response = self.client.get('/legal-sections/', {'category': 'nope'})

        self.assertEqual(response.context['active_category'], '')
        self.assertEqual(response.context['result_count'], LegalSection.objects.count())

    def test_navbar_links_to_legal_sections(self):
        response = self.client.get('/')

        self.assertContains(response, 'href="/legal-sections/"')


class LegalSectionSuggestionTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('load_legal_sections', stdout=StringIO())

    def setUp(self):
        self.user = User.objects.create_user('sections-officer', password='pass-12345')
        self.user.groups.add(Group.objects.get(name='canAnalyse'))
        self.client.force_login(self.user)
        self.report = CrimeReport.objects.create(
            title='Phone snatched',
            description='Two men on a bike grabbed my phone near the station.',
            location='Pune',
            date_reported=timezone.now(),
            submitted_by=self.user,
        )

    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.call_ai')
    def test_only_catalogue_sections_are_kept(self, call_gemini):
        call_gemini.return_value = {'sections': [
            {'section_number': '304', 'reason': 'Phone was grabbed.'},
            {'section_number': '999', 'reason': 'Invented section.'},
            {'section_number': '304', 'reason': 'Duplicate.'},
            {'section_number': '303', 'reason': 'Property was taken.'},
        ]}
        catalogue = list(LegalSection.objects.all())

        result = suggest_legal_sections(self.report, catalogue)

        self.assertEqual(
            [item['section_number'] for item in result], ['304', '303'],
        )
        schema = call_gemini.call_args.args[2]
        allowed = schema['properties']['sections']['items']['properties'][
            'section_number']['enum']
        self.assertEqual(sorted(allowed), sorted(s.section_number for s in catalogue))
        self.assertIn('Two men on a bike', call_gemini.call_args.args[1])
        # Only number and title go in the prompt, to keep it small.
        prompt = call_gemini.call_args.args[1]
        self.assertIn(f'BNS {catalogue[0].section_number}', prompt)
        self.assertNotIn(catalogue[0].description, prompt)

    @patch('crime.views.call_ai')
    def test_empty_catalogue_skips_gemini(self, call_gemini):
        self.assertEqual(suggest_legal_sections(self.report, []), [])
        call_gemini.assert_not_called()

    def test_suggestions_for_removed_sections_are_skipped(self):
        self.report.suggested_sections = [
            {'section_number': '304', 'reason': 'Snatching.'},
            {'section_number': '999', 'reason': 'No longer in the catalogue.'},
        ]

        loaded = load_suggested_sections(self.report)

        self.assertEqual([item['section'].title for item in loaded], ['Snatching'])

    def test_analyze_shows_and_saves_suggested_sections(self):
        with patch(
            'crime.views.generate_crime_analysis', return_value='Summary',
        ), patch('crime.views.find_similar_cases', return_value=[]), patch(
            'crime.views.suggest_legal_sections',
            return_value=[{'section_number': '304', 'reason': 'Phone was grabbed.'}],
        ) as suggest:
            response = self.client.post(f'/report/{self.report.get_url_slug()}/')

        self.assertContains(response, 'Possibly applicable BNS sections')
        self.assertContains(response, 'BNS 304')
        self.assertContains(response, 'Phone was grabbed.')
        self.assertContains(response, 'href="/legal-sections/?category=property#bns-304"')
        self.assertContains(response, 'not legal advice')
        self.assertEqual(len(suggest.call_args.args[1]), LegalSection.objects.count())
        self.report.refresh_from_db()
        self.assertEqual(self.report.suggested_sections[0]['section_number'], '304')

        # Saved suggestions still show on a later visit.
        response = self.client.get(f'/report/{self.report.get_url_slug()}/')
        self.assertContains(response, 'Phone was grabbed.')

    def test_suggestion_failure_keeps_summary(self):
        with patch(
            'crime.views.generate_crime_analysis', return_value='Summary',
        ), patch('crime.views.find_similar_cases', return_value=[]), patch(
            'crime.views.suggest_legal_sections',
            side_effect=AIServiceError('Sections unavailable'),
        ):
            response = self.client.post(f'/report/{self.report.get_url_slug()}/')

        self.assertContains(response, 'Sections unavailable')
        self.report.refresh_from_db()
        self.assertEqual(self.report.analysis, 'Summary')
        self.assertEqual(self.report.suggested_sections, [])

    def test_legal_reference_cards_have_anchors(self):
        response = self.client.get('/legal-sections/')

        self.assertContains(response, 'id="bns-304"')


class AIProviderSwitchTests(TestCase):
    @patch.dict('os.environ', {'GROQ_API_KEY': 'groq-key', 'USE_API': 'GROQ'})
    @patch('crime.views.genai.Client')
    @patch('crime.views.Groq')
    def test_use_api_groq_sends_request_to_groq(self, groq_factory, gemini):
        completion = groq_factory.return_value.chat.completions.create
        completion.return_value.choices[0].message.content = 'Groq summary'

        analysis = generate_crime_analysis(
            'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
        )

        self.assertEqual(analysis, 'Groq summary')
        gemini.assert_not_called()
        self.assertEqual(groq_factory.call_args.kwargs['api_key'], 'groq-key')
        self.assertEqual(groq_factory.call_args.kwargs['max_retries'], 0)
        request = completion.call_args.kwargs
        self.assertEqual(request['model'], 'openai/gpt-oss-120b')
        self.assertIn('A phone was stolen.', request['messages'][0]['content'])
        self.assertNotIn('response_format', request)

    @patch.dict('os.environ', {'GROQ_API_KEY': 'groq-key', 'USE_API': 'groq '})
    @patch('crime.views.Groq')
    def test_groq_json_request_uses_json_schema(self, groq_factory):
        from .views import call_ai

        completion = groq_factory.return_value.chat.completions.create
        completion.return_value.choices[0].message.content = '{"ok": true}'

        self.assertEqual(
            call_ai('groq-key', 'prompt', {'type': 'object'}), {'ok': True}
        )
        response_format = completion.call_args.kwargs['response_format']
        self.assertEqual(response_format['type'], 'json_schema')
        self.assertEqual(
            response_format['json_schema']['schema'], {'type': 'object'}
        )

    @patch.dict('os.environ', {'GROQ_API_KEY': 'groq-key', 'USE_API': 'GROQ'})
    @patch('crime.views.Groq')
    def test_groq_timeout_is_reported_clearly(self, groq_factory):
        create = groq_factory.return_value.chat.completions.create
        create.side_effect = TimeoutError

        with self.assertRaisesRegex(AIServiceError, 'Groq analysis timed out'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )

    @patch.dict('os.environ', {'USE_API': 'OPENAI'})
    def test_unknown_provider_is_rejected(self):
        with self.assertRaisesRegex(AIServiceError, 'USE_API must be one of'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )

    @patch.dict('os.environ', {'USE_API': 'GROQ', 'GROQ_API_KEY': ''})
    def test_missing_key_names_the_selected_provider(self):
        with self.assertRaisesRegex(AIServiceError, 'GROQ_API_KEY'):
            generate_crime_analysis(
                'Theft', 'A phone was stolen.', 'Mumbai', '2026-11-26'
            )


class OutputTokenCapTests(TestCase):
    @patch.dict('os.environ', {'GEMINI_API_KEY': 'test-key', 'USE_API': 'GEMINI'})
    @patch('crime.views.genai.Client')
    def test_gemini_request_caps_output_tokens(self, client_factory):
        from .views import call_ai

        client = client_factory.return_value
        client.interactions.create.return_value.output_text = '{"ok": true}'

        call_ai('test-key', 'prompt', {'type': 'object'}, label='rank')

        config = client.interactions.create.call_args.kwargs['generation_config']
        self.assertEqual(config['max_output_tokens'], 2000)

    @patch.dict('os.environ', {'GROQ_API_KEY': 'groq-key', 'USE_API': 'GROQ'})
    @patch('crime.views.Groq')
    def test_groq_request_caps_output_tokens(self, groq_factory):
        from .views import call_ai

        create = groq_factory.return_value.chat.completions.create
        create.return_value.choices[0].message.content = '{"ok": true}'

        call_ai('groq-key', 'prompt', {'type': 'object'}, label='classify')

        self.assertEqual(create.call_args.kwargs['max_completion_tokens'], 600)

    @patch.dict('os.environ', {'GROQ_API_KEY': 'groq-key', 'USE_API': 'GROQ'})
    @patch('crime.views.Groq')
    def test_groq_truncated_output_is_reported_clearly(self, groq_factory):
        from .views import call_ai

        create = groq_factory.return_value.chat.completions.create
        create.return_value.choices[0].finish_reason = 'length'

        with self.assertRaisesRegex(AIServiceError, 'output limit'):
            call_ai('groq-key', 'prompt', {'type': 'object'}, label='rank')

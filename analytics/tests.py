from datetime import datetime, timezone as dt_timezone

from django.contrib.auth.models import Permission, User
from django.test import TestCase

from crime.models import CrimeReport

from . import stats


def make_report(owner=None, **kwargs):
    defaults = {
        'title': 'Case',
        'description': 'Details',
        'location': kwargs.get('city', 'Pune'),
        'date_reported': datetime(2023, 3, 10, tzinfo=dt_timezone.utc),
        'submitted_by': owner,
    }
    defaults.update(kwargs)
    return CrimeReport.objects.create(**defaults)


class StatsTests(TestCase):
    def test_ranked_counts_orders_by_count_and_folds_the_tail(self):
        for city, n in [('Delhi', 3), ('Pune', 2), ('Agra', 1), ('Patna', 1)]:
            for _ in range(n):
                make_report(city=city)
        make_report(city='')

        rows = stats.ranked_counts(CrimeReport.objects.all(), 'city', limit=2)

        self.assertEqual([r['label'] for r in rows], ['Delhi', 'Pune', 'Other (2)'])
        self.assertEqual([r['count'] for r in rows], [3, 2, 2])
        self.assertEqual(rows[0]['width'], 100)
        self.assertTrue(rows[-1]['is_other'])

    def test_ranked_counts_can_rename_values(self):
        make_report(weapon_used='None')

        rows = stats.ranked_counts(
            CrimeReport.objects.all(), 'weapon_used', labels={'None': 'No weapon'},
        )

        self.assertEqual(rows[0]['label'], 'No weapon')

    def test_age_bands_include_band_edges_and_skip_missing_ages(self):
        for age in [17, 18, 24, 25, 65, 74, 75, 79]:
            make_report(victim_age=age)
        make_report(victim_age=None)

        counts = {b['label']: b['count'] for b in stats.age_bands(CrimeReport.objects.all())}

        self.assertEqual(counts['Under 18'], 1)
        self.assertEqual(counts['18-24'], 2)
        self.assertEqual(counts['25-34'], 1)
        self.assertEqual(counts['65-74'], 2)
        self.assertEqual(counts['75+'], 2)
        self.assertEqual(sum(counts.values()), 8)

    def test_gender_split_shares_add_up(self):
        for gender in ['F', 'F', 'M', 'X', '']:
            make_report(victim_gender=gender)

        split = stats.gender_split(CrimeReport.objects.all())

        self.assertEqual(split['total'], 4)
        self.assertEqual([p['share'] for p in split['parts']], [50.0, 25.0, 25.0])

    def test_summary_closure_rate_ignores_unknown_status(self):
        make_report(case_closed=True, police_deployed=4)
        make_report(case_closed=False, police_deployed=6)
        make_report(case_closed=None)

        summary = stats.summary(CrimeReport.objects.all())

        self.assertEqual(summary['total'], 3)
        self.assertEqual(summary['closure_rate'], 50.0)
        self.assertEqual(summary['avg_police'], 5.0)

    def test_monthly_trend_buckets_by_month(self):
        make_report(date_reported=datetime(2023, 1, 5, tzinfo=dt_timezone.utc))
        make_report(date_reported=datetime(2023, 1, 25, tzinfo=dt_timezone.utc))
        make_report(date_reported=datetime(2023, 2, 2, tzinfo=dt_timezone.utc))

        trend = stats.monthly_trend(CrimeReport.objects.all())

        self.assertEqual([p['count'] for p in trend['points']], [2, 1])
        self.assertEqual(trend['last']['label'], 'Feb 2023')
        self.assertIsNone(stats.monthly_trend(CrimeReport.objects.none()))

    def test_axis_maximum_is_a_clean_multiple_of_four_ticks(self):
        cases = {50: 60, 468: 600, 1000: 1000, 7: 8, 0: 4, 1150: 1200}
        for value, expected in cases.items():
            self.assertEqual(stats._nice_ceiling(value), expected, value)


class DashboardViewTests(TestCase):
    def setUp(self):
        self.reporter = User.objects.create_user('reporter', password='pass-12345')
        self.analyst = User.objects.create_user('analyst', password='pass-12345')
        self.analyst.user_permissions.add(Permission.objects.get(codename='can_analyse'))
        make_report(self.reporter, city='Pune', weapon_used='Knife')
        make_report(self.analyst, city='Delhi', weapon_used='Firearm',
                    date_reported=datetime(2021, 6, 1, tzinfo=dt_timezone.utc))
        make_report(None, city='Delhi', weapon_used='Poison')

    def test_login_is_required(self):
        response = self.client.get('/analytics/')

        self.assertRedirects(response, '/login/?next=/analytics/')

    def test_reporter_sees_only_their_own_reports(self):
        self.client.force_login(self.reporter)

        response = self.client.get('/analytics/')

        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'analytics/dashboard.html')
        self.assertEqual(response.context['summary']['total'], 1)
        self.assertEqual(response.context['cities'], ['Pune'])
        self.assertContains(response, 'Based only on reports you have submitted')

    def test_analyst_sees_every_report_and_can_filter(self):
        self.client.force_login(self.analyst)

        response = self.client.get('/analytics/')
        self.assertEqual(response.context['summary']['total'], 3)
        self.assertEqual(response.context['years'], [2023, 2022, 2021])

        response = self.client.get('/analytics/', {'city': 'Delhi', 'year': '2021'})
        self.assertEqual(response.context['summary']['total'], 1)
        self.assertEqual([r['label'] for r in response.context['by_weapon']], ['Firearm'])

    def test_unknown_filter_values_are_ignored(self):
        self.client.force_login(self.reporter)

        response = self.client.get('/analytics/', {'city': 'Delhi', 'year': '1999'})

        self.assertEqual(response.context['active_city'], '')
        self.assertIsNone(response.context['active_year'])
        self.assertEqual(response.context['summary']['total'], 1)

    def test_empty_dashboard_shows_a_message(self):
        newcomer = User.objects.create_user('newcomer', password='pass-12345')
        self.client.force_login(newcomer)

        response = self.client.get('/analytics/')

        self.assertContains(response, 'No reports to analyse yet')

    def test_navbar_links_to_dashboard(self):
        response = self.client.get('/')

        self.assertContains(response, 'href="/analytics/"')

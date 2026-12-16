import re

from django.db import models
from django.utils.text import slugify
from django.conf import settings



class CrimeReportQuerySet(models.QuerySet):
    def visible_to(self, user):
        """Analysts (crime.can_analyse) see every report; others only their own."""
        if user.has_perm('crime.can_analyse'):
            return self
        return self.filter(submitted_by=user)


class CrimeReport(models.Model):
    objects = CrimeReportQuerySet.as_manager()

    submitted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='crime_reports',
    )
    title = models.CharField(max_length=200)
    description = models.TextField()
    location = models.CharField(max_length=200)
    date_reported = models.DateTimeField()
    analysis = models.TextField(blank=True)
    # Gemini-ranked similar cases: [{case_id, similarity_score, matching_points, reason}]
    similar_cases = models.JSONField(default=list, blank=True)
    # Gemini-suggested BNS sections, limited to the LegalSection catalogue:
    # [{section_number, reason}]
    suggested_sections = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    report_number = models.IntegerField(blank=True, null=True)
    date_of_occurrence = models.DateTimeField(blank=True, null=True)
    time_of_occurrence = models.DateTimeField(blank=True, null=True)
    city = models.CharField(max_length=200, blank=True)
    crime_code = models.IntegerField(blank=True, null=True)
    crime_description = models.TextField(blank=True)
    victim_age = models.IntegerField(blank=True, null=True)
    victim_gender = models.CharField(max_length=50, blank=True)
    weapon_used = models.CharField(max_length=200, blank=True)
    crime_domain = models.CharField(max_length=200, blank=True)
    police_deployed = models.IntegerField(blank=True, null=True)
    case_closed = models.BooleanField(blank=True, null=True)
    date_case_closed = models.DateTimeField(blank=True, null=True)

    class Meta:
        permissions = [
            ('can_analyse', 'Can analyse crime reports'),
        ]

    def get_url_slug(self):
        return f'{slugify(self.title) or "report"}-{self.pk}'

    def __str__(self):
        return self.title


class LegalSection(models.Model):
    """A section of the Bharatiya Nyaya Sanhita, 2023 (BNS), with its old IPC equivalent."""

    CATEGORY_CHOICES = [
        ('human_body', 'Offences Affecting the Human Body'),
        ('women_children', 'Offences Against Women and Children'),
        ('property', 'Offences Against Property'),
        ('state_public_order', 'Offences Against the State and Public Order'),
        ('public_safety', 'Public Safety and Negligence'),
        ('documents', 'Forgery and False Documents'),
        ('intimidation_defamation', 'Criminal Intimidation, Insult and Defamation'),
        ('public_justice', 'Offences Against Public Justice and Authority'),
        ('abetment_conspiracy', 'Abetment, Conspiracy and Attempt'),
    ]

    section_number = models.CharField(max_length=20, unique=True)
    # Leading integer of section_number, so "61" sorts before "103".
    section_sort = models.PositiveIntegerField(default=0, editable=False)
    ipc_section = models.CharField(
        max_length=50,
        blank=True,
        help_text='Equivalent IPC section(s); blank when the offence is new in BNS.',
    )
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=40, choices=CATEGORY_CHOICES)
    description = models.TextField()
    punishment = models.TextField(blank=True)

    class Meta:
        ordering = ['section_sort', 'section_number']

    def save(self, *args, **kwargs):
        digits = re.match(r'\d+', self.section_number or '')
        self.section_sort = int(digits.group()) if digits else 0
        super().save(*args, **kwargs)

    @property
    def is_new_in_bns(self):
        return not self.ipc_section

    def __str__(self):
        return f'BNS {self.section_number}: {self.title}'

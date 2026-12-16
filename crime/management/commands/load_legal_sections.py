import json
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from crime.models import LegalSection

DEFAULT_PATH = Path(__file__).resolve().parents[2] / 'data' / 'bns_sections.json'
FIELDS = ('ipc_section', 'title', 'category', 'description', 'punishment')


class Command(BaseCommand):
    help = 'Load or update BNS legal sections from a JSON file (safe to re-run).'

    def add_arguments(self, parser):
        parser.add_argument('--path', default=str(DEFAULT_PATH))

    def handle(self, *args, **options):
        path = Path(options['path'])
        try:
            entries = json.loads(path.read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError) as error:
            raise CommandError(f'Could not read {path}: {error}') from error

        valid_categories = {key for key, _ in LegalSection.CATEGORY_CHOICES}
        created = updated = 0
        with transaction.atomic():
            for index, entry in enumerate(entries, start=1):
                number = str(entry.get('section_number', '')).strip()
                if not number:
                    raise CommandError(f'Entry {index}: section_number is required')
                if entry.get('category') not in valid_categories:
                    raise CommandError(
                        f'Entry {index} (BNS {number}): unknown category '
                        f'{entry.get("category")!r}'
                    )
                _, was_created = LegalSection.objects.update_or_create(
                    section_number=number,
                    defaults={field: entry.get(field, '') for field in FIELDS},
                )
                created += was_created
                updated += not was_created

        self.stdout.write(self.style.SUCCESS(
            f'Legal sections loaded: {created} created, {updated} updated.'
        ))

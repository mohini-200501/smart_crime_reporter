from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


def create_can_analyse_group(apps, schema_editor):
    Group = apps.get_model('auth', 'Group')
    Permission = apps.get_model('auth', 'Permission')
    ContentType = apps.get_model('contenttypes', 'ContentType')

    content_type, _ = ContentType.objects.get_or_create(
        app_label='crime',
        model='crimereport',
    )
    permission, _ = Permission.objects.get_or_create(
        codename='can_analyse',
        name='Can analyse crime reports',
        content_type=content_type,
    )
    group, _ = Group.objects.get_or_create(name='canAnalyse')
    group.permissions.add(permission)


def remove_can_analyse_group(apps, schema_editor):
    Group = apps.get_model('auth', 'Group')
    Group.objects.filter(name='canAnalyse').delete()


class Migration(migrations.Migration):

    dependencies = [
        ('crime', '0003_crimereport_analysis'),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name='crimereport',
            name='submitted_by',
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name='crime_reports',
                to=settings.AUTH_USER_MODEL,
            ),
        ),
        migrations.AlterModelOptions(
            name='crimereport',
            options={
                'permissions': [
                    ('can_analyse', 'Can analyse crime reports'),
                ],
            },
        ),
        migrations.RunPython(
            create_can_analyse_group,
            remove_can_analyse_group,
        ),
    ]

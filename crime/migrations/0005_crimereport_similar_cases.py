from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('crime', '0004_report_owner_and_analysis_group'),
    ]

    operations = [
        migrations.AddField(
            model_name='crimereport',
            name='similar_cases',
            field=models.JSONField(blank=True, default=list),
        ),
    ]

from django.db import migrations, models


def check_for_duplicates(apps, schema_editor):
    Crop = apps.get_model('farmers', 'Crop')
    duplicates = (
        Crop.objects.values('farmer_id', 'name', 'variety', 'planting_date')
        .annotate(count=models.Count('id'))
        .filter(count__gt=1)
    )
    duplicate_rows = list(duplicates)
    if duplicate_rows:
        details = ', '.join(
            f"farmer={row['farmer_id']}, name={row['name']}, variety={row['variety'] or 'blank'}, date={row['planting_date']}"
            for row in duplicate_rows[:10]
        )
        raise RuntimeError(
            'Existing duplicate crop records were found for the same farmer, crop name, variety, and planting date. '
            f'Please resolve them manually before applying this migration. Duplicate samples: {details}'
        )


class Migration(migrations.Migration):
    dependencies = [('farmers', '0003_livestock_unique_constraint')]

    operations = [
        migrations.RunPython(check_for_duplicates, migrations.RunPython.noop),
        migrations.AddConstraint(
            model_name='crop',
            constraint=models.UniqueConstraint(
                fields=['farmer', 'name', 'variety', 'planting_date'],
                name='unique_farmer_crop_identity',
            ),
        ),
    ]

from django.db import migrations, models


def check_for_duplicates(apps, schema_editor):
    Livestock = apps.get_model('farmers', 'Livestock')
    duplicates = (
        Livestock.objects.values('farmer_id', 'animal_type', 'breed', 'date_acquired')
        .annotate(count=models.Count('id'))
        .filter(count__gt=1)
    )
    duplicate_rows = list(duplicates)
    if duplicate_rows:
        details = ', '.join(
            f"farmer={row['farmer_id']}, type={row['animal_type']}, breed={row['breed'] or 'blank'}, date={row['date_acquired']}"
            for row in duplicate_rows[:10]
        )
        raise RuntimeError(
            'Existing duplicate livestock records were found for the same farmer, animal type, breed, and date acquired. '
            f'Please resolve them manually before applying this migration. Duplicate samples: {details}'
        )


class Migration(migrations.Migration):
    dependencies = [('farmers', '0002_alter_livestock_quantity')]

    operations = [
        migrations.RunPython(check_for_duplicates, migrations.RunPython.noop),
        migrations.AddConstraint(
            model_name='livestock',
            constraint=models.UniqueConstraint(
                fields=['farmer', 'animal_type', 'breed', 'date_acquired'],
                name='unique_farmer_livestock_identity',
            ),
        ),
    ]

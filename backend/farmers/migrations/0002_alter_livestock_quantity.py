from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [('farmers', '0002_alter_crop_options_alter_livestock_options_and_more')]
    operations = [
        migrations.AlterField(
            model_name='livestock',
            name='quantity',
            field=models.DecimalField(decimal_places=2, max_digits=10),
        ),
    ]

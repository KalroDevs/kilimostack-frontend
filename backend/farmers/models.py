from django.conf import settings
from django.db import models


class FarmerProfile(models.Model):
    class VerificationStatus(models.TextChoices):
        PENDING = 'pending', 'Pending'
        VERIFIED = 'verified', 'Verified'
        REJECTED = 'rejected', 'Rejected'

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='farmer_profile')
    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    land_size = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    farmer_id = models.CharField(max_length=64, unique=True)
    county = models.CharField(max_length=100)
    registration_date = models.DateField()
    national_id = models.CharField(max_length=32, unique=True)
    sub_county = models.CharField(max_length=100)
    verification_status = models.CharField(max_length=10, choices=VerificationStatus.choices, default=VerificationStatus.PENDING)
    phone_number = models.CharField(max_length=24)
    village = models.CharField(max_length=100)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        indexes = [models.Index(fields=['county']), models.Index(fields=['farmer_id'])]


class Crop(models.Model):
    farmer = models.ForeignKey(FarmerProfile, on_delete=models.CASCADE, related_name='crops')
    name = models.CharField(max_length=100)
    variety = models.CharField(max_length=100, blank=True)
    area_acres = models.DecimalField(max_digits=8, decimal_places=2)
    planting_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-planting_date', '-id']
        indexes = [models.Index(fields=['farmer', 'planting_date'])]
        constraints = [
            models.UniqueConstraint(
                fields=['farmer', 'name', 'variety', 'planting_date'],
                name='unique_farmer_crop_identity',
            )
        ]


class Livestock(models.Model):
    farmer = models.ForeignKey(FarmerProfile, on_delete=models.CASCADE, related_name='livestock')
    animal_type = models.CharField(max_length=100)
    breed = models.CharField(max_length=100, blank=True)
    quantity = models.DecimalField(max_digits=10, decimal_places=2)
    date_acquired = models.DateField()
    health_status = models.CharField(max_length=50, default='Healthy')
    last_vaccination = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date_acquired', '-id']
        indexes = [models.Index(fields=['farmer', 'animal_type'])]
        constraints = [
            models.UniqueConstraint(
                fields=['farmer', 'animal_type', 'breed', 'date_acquired'],
                name='unique_farmer_livestock_identity',
            )
        ]

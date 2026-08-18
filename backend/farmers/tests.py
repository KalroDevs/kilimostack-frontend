from django.contrib.auth import get_user_model
from django.db import IntegrityError
from django.test import TestCase
from rest_framework.test import APIClient

from farmers.models import FarmerProfile, Livestock

User = get_user_model()


class LivestockDuplicateTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='farmer@example.com',
            email='farmer@example.com',
            password='StrongPass123!',
        )
        self.profile = FarmerProfile.objects.create(
            user=self.user,
            full_name='Test Farmer',
            email='farmer@example.com',
            land_size=12.5,
            farmer_id='FARM-001',
            county='Nairobi',
            registration_date='2024-01-10',
            national_id='12345678',
            sub_county='Dagoretti',
            phone_number='0712345678',
            village='Kibera',
        )
        self.client = APIClient()
        self.client.force_authenticate(user=self.user)

    def test_duplicate_livestock_is_rejected_by_api(self):
        Livestock.objects.create(
            farmer=self.profile,
            animal_type='Dairy Cow',
            breed='Holstein',
            quantity=3,
            date_acquired='2024-02-15',
        )

        response = self.client.post(
            '/api/livestock/',
            {
                'animal_type': 'Dairy Cow',
                'breed': 'Holstein',
                'quantity': 5,
                'date_acquired': '2024-02-15',
                'health_status': 'Healthy',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn('already exists', response.content.decode('utf-8').lower())

    def test_duplicate_livestock_is_scoped_to_farmer(self):
        other_user = User.objects.create_user(
            username='other@example.com',
            email='other@example.com',
            password='StrongPass123!',
        )
        other_profile = FarmerProfile.objects.create(
            user=other_user,
            full_name='Other Farmer',
            email='other@example.com',
            land_size=8,
            farmer_id='FARM-002',
            county='Kisumu',
            registration_date='2024-01-12',
            national_id='87654321',
            sub_county='Kisumu East',
            phone_number='0711223344',
            village='Manyatta',
        )

        Livestock.objects.create(
            farmer=self.profile,
            animal_type='Goats',
            breed='Galla',
            quantity=4,
            date_acquired='2024-03-01',
        )

        other_client = APIClient()
        other_client.force_authenticate(user=other_user)
        response = other_client.post(
            '/api/livestock/',
            {
                'animal_type': 'Goats',
                'breed': 'Galla',
                'quantity': 2,
                'date_acquired': '2024-03-01',
                'health_status': 'Healthy',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 201)

    def test_database_unique_constraint_blocks_duplicate_inserts(self):
        Livestock.objects.create(
            farmer=self.profile,
            animal_type='Chicken',
            breed='Kuroiler',
            quantity=10,
            date_acquired='2024-04-05',
        )

        with self.assertRaises(IntegrityError):
            Livestock.objects.create(
                farmer=self.profile,
                animal_type='Chicken',
                breed='Kuroiler',
                quantity=12,
                date_acquired='2024-04-05',
            )


class CropDuplicateTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='cropfarmer@example.com',
            email='cropfarmer@example.com',
            password='StrongPass123!',
        )
        self.profile = FarmerProfile.objects.create(
            user=self.user,
            full_name='Crop Farmer',
            email='cropfarmer@example.com',
            land_size=8,
            farmer_id='FARM-010',
            county='Kiambu',
            registration_date='2024-02-20',
            national_id='98765432',
            sub_county='Thika',
            phone_number='0711223344',
            village='Mangu',
        )
        self.client = APIClient()
        self.client.force_authenticate(user=self.user)

    def test_duplicate_crop_is_rejected_by_api(self):
        Crop = __import__('farmers.models', fromlist=['Crop']).Crop
        Crop.objects.create(
            farmer=self.profile,
            name='Maize',
            variety='H614',
            area_acres=2.5,
            planting_date='2024-04-01',
        )

        response = self.client.post(
            '/api/crops/',
            {
                'name': 'Maize',
                'variety': 'H614',
                'area_acres': 3.0,
                'planting_date': '2024-04-01',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn('already exists', response.content.decode('utf-8').lower())

    def test_duplicate_crop_is_scoped_to_farmer(self):
        Crop = __import__('farmers.models', fromlist=['Crop']).Crop
        other_user = User.objects.create_user(
            username='othercrop@example.com',
            email='othercrop@example.com',
            password='StrongPass123!',
        )
        other_profile = FarmerProfile.objects.create(
            user=other_user,
            full_name='Other Crop Farmer',
            email='othercrop@example.com',
            land_size=5,
            farmer_id='FARM-011',
            county='Nakuru',
            registration_date='2024-02-22',
            national_id='11223344',
            sub_county='Nakuru East',
            phone_number='0700000000',
            village='Molo',
        )

        Crop.objects.create(
            farmer=self.profile,
            name='Beans',
            variety='Rosecoco',
            area_acres=2,
            planting_date='2024-04-10',
        )

        other_client = APIClient()
        other_client.force_authenticate(user=other_user)
        response = other_client.post(
            '/api/crops/',
            {
                'name': 'Beans',
                'variety': 'Rosecoco',
                'area_acres': 1.5,
                'planting_date': '2024-04-10',
            },
            format='json',
        )

        self.assertEqual(response.status_code, 201)

    def test_database_unique_constraint_blocks_duplicate_crop_inserts(self):
        Crop = __import__('farmers.models', fromlist=['Crop']).Crop
        Crop.objects.create(
            farmer=self.profile,
            name='Potato',
            variety='Shangi',
            area_acres=2.5,
            planting_date='2024-05-01',
        )

        with self.assertRaises(IntegrityError):
            Crop.objects.create(
                farmer=self.profile,
                name='Potato',
                variety='Shangi',
                area_acres=4.0,
                planting_date='2024-05-01',
            )

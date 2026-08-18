from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Crop, FarmerProfile, Livestock


class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 'name')
    def get_name(self, obj):
        return obj.get_full_name() or obj.username


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    name = serializers.CharField(write_only=True, max_length=150)
    class Meta:
        model = User
        fields = ('name', 'email', 'password')
    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('An account with this email already exists.')
        return value.lower()
    def create(self, validated_data):
        name = validated_data.pop('name').strip()
        parts = name.split(maxsplit=1)
        return User.objects.create_user(username=validated_data['email'], email=validated_data['email'], password=validated_data['password'], first_name=parts[0], last_name=parts[1] if len(parts) > 1 else '')


class FarmerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmerProfile
        exclude = ('id', 'user', 'updated_at')
        read_only_fields = ('verification_status',)
    def validate_phone_number(self, value):
        if len(value.strip()) < 8:
            raise serializers.ValidationError('Enter a valid phone number.')
        return value.strip()


class CropSerializer(serializers.ModelSerializer):
    class Meta:
        model = Crop
        fields = ('id', 'name', 'variety', 'area_acres', 'planting_date', 'created_at')
        read_only_fields = ('id', 'created_at')

    def validate(self, attrs):
        request = self.context.get('request')
        if request and getattr(request, 'user', None):
            farmer = FarmerProfile.objects.filter(user=request.user).first()
            if farmer:
                crop_name = (attrs.get('name', getattr(self.instance, 'name', '') or '') or '').strip()
                variety = (attrs.get('variety', getattr(self.instance, 'variety', '') or '') or '').strip()
                planting_date = attrs.get('planting_date', getattr(self.instance, 'planting_date', None))
                queryset = Crop.objects.filter(farmer=farmer)
                if self.instance:
                    queryset = queryset.exclude(pk=self.instance.pk)
                if crop_name and planting_date:
                    queryset = queryset.filter(
                        name__iexact=crop_name,
                        variety__iexact=variety,
                        planting_date=planting_date,
                    )
                    if queryset.exists():
                        raise serializers.ValidationError({'non_field_errors': ['This crop record already exists.']})
        return attrs

    def validate_area_acres(self, value):
        if value <= 0:
            raise serializers.ValidationError('Area must be greater than zero.')
        return value


class LivestockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Livestock
        fields = ('id', 'animal_type', 'breed', 'quantity', 'date_acquired', 'health_status', 'last_vaccination', 'created_at')
        read_only_fields = ('id', 'created_at')

    def validate(self, attrs):
        request = self.context.get('request')
        if request and getattr(request, 'user', None):
            farmer = FarmerProfile.objects.filter(user=request.user).first()
            if farmer:
                animal_type = (attrs.get('animal_type', getattr(self.instance, 'animal_type', '') or '') or '').strip()
                breed = (attrs.get('breed', getattr(self.instance, 'breed', '') or '') or '').strip()
                date_acquired = attrs.get('date_acquired', getattr(self.instance, 'date_acquired', None))
                queryset = Livestock.objects.filter(farmer=farmer)
                if self.instance:
                    queryset = queryset.exclude(pk=self.instance.pk)
                if animal_type and date_acquired:
                    queryset = queryset.filter(
                        animal_type__iexact=animal_type,
                        breed__iexact=breed,
                        date_acquired=date_acquired,
                    )
                    if queryset.exists():
                        raise serializers.ValidationError({'non_field_errors': ['This livestock record already exists.']})
        return attrs

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError('Quantity must be greater than zero.')
        return value

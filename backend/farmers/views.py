from django.contrib.auth.models import User
from rest_framework import generics, status, viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.views import APIView
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Crop, FarmerProfile, Livestock
from .serializers import CropSerializer, FarmerProfileSerializer, LivestockSerializer, RegisterSerializer, UserSerializer


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({'user': UserSerializer(user).data, 'access': str(refresh.access_token), 'refresh': str(refresh)}, status=status.HTTP_201_CREATED)


class MeView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    def get_object(self): return self.request.user


class ProfileView(APIView):
    serializer_class = FarmerProfileSerializer
    def get(self, request):
        profile = FarmerProfile.objects.filter(user=request.user).first()
        if not profile:
            return Response({'detail': 'Create your farmer identity before adding farm records.'}, status=status.HTTP_404_NOT_FOUND)
        return Response(self.serializer_class(profile).data)
    def post(self, request):
        profile = FarmerProfile.objects.filter(user=request.user).first()
        serializer = self.serializer_class(profile, data=request.data) if profile else self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(user=request.user) if not profile else serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK if profile else status.HTTP_201_CREATED)
    def put(self, request):
        return self.post(request)


class OwnedProfileMixin:
    def get_profile(self):
        profile = FarmerProfile.objects.filter(user=self.request.user).first()
        if not profile:
            raise ValidationError({'profile': 'Create and save your farmer identity before adding crops or livestock.'})
        return profile


class CropViewSet(OwnedProfileMixin, viewsets.ModelViewSet):
    serializer_class = CropSerializer
    def get_queryset(self): return Crop.objects.filter(farmer__user=self.request.user)
    def perform_create(self, serializer): serializer.save(farmer=self.get_profile())


class LivestockViewSet(OwnedProfileMixin, viewsets.ModelViewSet):
    serializer_class = LivestockSerializer
    def get_queryset(self): return Livestock.objects.filter(farmer__user=self.request.user)
    def get_object(self):
        return super().get_object()
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
    def perform_create(self, serializer): serializer.save(farmer=self.get_profile())

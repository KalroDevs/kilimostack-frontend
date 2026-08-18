from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import CropViewSet, LivestockViewSet, MeView, ProfileView, RegisterView

router = DefaultRouter()
router.register('crops', CropViewSet, basename='crop')
router.register('livestock', LivestockViewSet, basename='livestock')
urlpatterns = [
    path('auth/register/', RegisterView.as_view()), path('auth/login/', TokenObtainPairView.as_view()), path('auth/refresh/', TokenRefreshView.as_view()), path('auth/me/', MeView.as_view()),
    path('farmer/profile/', ProfileView.as_view()), path('', include(router.urls)),
    path("api/auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/farmer/profile/<int:id>/", ProfileView.as_view(), name="profile"),
]

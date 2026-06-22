from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DonorViewSet, BloodRequestViewSet
from django.urls import path
from .views import test_email
from .views import register_donor
from .views import register, login

router = DefaultRouter()

router.register('donors', DonorViewSet, basename='donors')
router.register('requests', BloodRequestViewSet, basename='requests')

urlpatterns = [
    path('', include(router.urls)),
    path("test-email/", test_email),
    path("register-donor/", register_donor),
    path("register/", register),
    path("login/", login),
]












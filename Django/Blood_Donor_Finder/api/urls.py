from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DonorViewSet, BloodRequestViewSet

router = DefaultRouter()

router.register('donors', DonorViewSet, basename='donors')
router.register('requests', BloodRequestViewSet, basename='requests')

urlpatterns = [
    path('', include(router.urls)),
]
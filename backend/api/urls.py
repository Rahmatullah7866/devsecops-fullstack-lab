from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ItemViewSet, health
router = DefaultRouter()
router.register(r"items", ItemViewSet)
urlpatterns = [path("health/", health), path("", include(router.urls))]

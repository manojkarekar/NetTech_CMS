from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import BatchViewSet


class BatchRouter(DefaultRouter):
    include_root_view = False


router = BatchRouter()
router.register(r"", BatchViewSet, basename="batch")

urlpatterns = [
    path("", include(router.urls)),
]
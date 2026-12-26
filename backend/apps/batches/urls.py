from django.urls import path

from backend.apps.batches.views import (
    BatchListCreateView,
    BatchDetailView,
    BatchEnrollStudentsView,
)

urlpatterns = [
    path(
        "",
        BatchListCreateView.as_view(),
        name="batch-list-create",
    ),

    path(
        "<int:pk>/",
        BatchDetailView.as_view(),
        name="batch-detail",
    ),

    path(
        "<int:pk>/enroll/",
        BatchEnrollStudentsView.as_view(),
        name="batch-enroll-students",
    ),
]
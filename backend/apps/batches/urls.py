
from django.urls import path

from backend.apps.batches.views import (
    BatchListCreateView,
    BatchDetailView,
    BatchStudentListCreateView,
    MyBatchesView,
    MyClassScheduleView,
)

urlpatterns = [
    path("", BatchListCreateView.as_view(), name="batch-list-create"),

    path(
        "my-batches/",
        MyBatchesView.as_view(),
        name="my-batches",
    ),

    path(
        "enrollments/",
        BatchStudentListCreateView.as_view(),
        name="batch-enrollment-list-create",
    ),

    path(
        "<int:pk>/",
        BatchDetailView.as_view(),
        name="batch-detail",
    ),
    
     path(
        "my-schedule/",
        MyClassScheduleView.as_view(),
        name="my-class-schedule",
    ),
]

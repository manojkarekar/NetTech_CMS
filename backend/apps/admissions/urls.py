from django.urls import path

from backend.apps.admissions.views import (
    AdmissionDetailView,
    AdmissionListCreateView,
    AdmissionStatusUpdateView,
)

app_name = "admissions"

urlpatterns = [
    path("", AdmissionListCreateView.as_view(), name="admission-list-create"),
    path("<int:pk>/", AdmissionDetailView.as_view(), name="admission-detail"),
    path("<int:pk>/status/", AdmissionStatusUpdateView.as_view(), name="admission-status"),
]
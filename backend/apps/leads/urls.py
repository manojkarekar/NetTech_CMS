from django.urls import path

from backend.apps.leads.views import (
    LeadDetailView,
    LeadListCreateView,
    LeadStatusUpdateView,
)

app_name = "leads"

urlpatterns = [
    path("", LeadListCreateView.as_view(), name="lead-list-create"),
    path("<int:pk>/", LeadDetailView.as_view(), name="lead-detail"),
    path("<int:pk>/status/", LeadStatusUpdateView.as_view(), name="lead-status"),
]
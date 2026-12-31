from django.urls import path
from .views import (
    AcademicProgressDetailView,
    AcademicProgressListCreateView,
)

urlpatterns = [
    path(
        "",
        AcademicProgressListCreateView.as_view(),
        name="academic-progress-list-create",
    ),
    path(
        "<int:pk>/",
        AcademicProgressDetailView.as_view(),
        name="academic-progress-detail",
    ),
]
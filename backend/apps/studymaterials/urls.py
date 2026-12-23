
from django.urls import path

from backend.apps.studymaterials.views import (
    MyStudyMaterialsView,
    StudyMaterialListCreateView,
    StudyMaterialDetailView,
)

urlpatterns = [
    # Student portal
    path(
        "my-materials/",
        MyStudyMaterialsView.as_view(),
        name="my-study-materials",
    ),

    # Admin
    path(
        "",
        StudyMaterialListCreateView.as_view(),
        name="study-material-list-create",
    ),

    path(
        "<int:pk>/",
        StudyMaterialDetailView.as_view(),
        name="study-material-detail",
    ),
]

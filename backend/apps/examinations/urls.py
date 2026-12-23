
from django.urls import path

from backend.apps.examinations.views import (
    MyExaminationsView,
    ExaminationListCreateView,
    ExaminationDetailView,
)

urlpatterns = [
    path(
        "my-examinations/",
        MyExaminationsView.as_view(),
        name="my-examinations",
    ),

    path(
        "",
        ExaminationListCreateView.as_view(),
        name="examination-list-create",
    ),

    path(
        "<int:pk>/",
        ExaminationDetailView.as_view(),
        name="examination-detail",
    ),
]

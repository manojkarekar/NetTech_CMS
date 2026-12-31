from django.urls import path

from backend.apps.examinations.views import (
    ExaminationDetailView,
    ExaminationListCreateView,
    MyExaminationsView,
    StudentExaminationDetailView,
    StudentExaminationListView,
)

urlpatterns = [
    path(
        "my-examinations/",
        MyExaminationsView.as_view(),
        name="my-examinations",
    ),
    path(
        "student-examinations/",
        StudentExaminationListView.as_view(),
        name="student-examination-list",
    ),
    path(
        "student-examinations/<int:pk>/",
        StudentExaminationDetailView.as_view(),
        name="student-examination-detail",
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
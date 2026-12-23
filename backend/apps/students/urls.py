from django.urls import path

from backend.apps.students.views import (
    StudentListCreateView,
    StudentDetailView,
    MyStudentProfileView,
    MyAcademicProgressView,
)

urlpatterns = [
    path("", StudentListCreateView.as_view(), name="student-list-create"),
    path("me/", MyStudentProfileView.as_view(), name="my-student-profile"),
    path(
        "academic-progress/",
        MyAcademicProgressView.as_view(),
        name="my-academic-progress",
    ),
    path("<int:pk>/", StudentDetailView.as_view(), name="student-detail"),
]
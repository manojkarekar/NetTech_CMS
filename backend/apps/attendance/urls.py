from django.urls import path

from backend.apps.attendance.views import (
    AttendanceListCreateView,
    AttendanceDetailView,
    MyAttendanceView,
)

urlpatterns = [
    path(
        "",
        AttendanceListCreateView.as_view(),
        name="attendance-list-create",
    ),

    path(
        "my-attendance/",
        MyAttendanceView.as_view(),
        name="my-attendance",
    ),

    path(
        "<int:pk>/",
        AttendanceDetailView.as_view(),
        name="attendance-detail",
    ),
]
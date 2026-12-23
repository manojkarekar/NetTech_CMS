from django.urls import path

from backend.apps.leavemanagement.views import (
    LeaveRequestListCreateView,
    LeaveRequestDetailView,
    LeaveRequestActionView,
)

urlpatterns = [

    # Student submit / student list / trainer list
    path(
        "requests/",
        LeaveRequestListCreateView.as_view(),
        name="leave-requests",
    ),

    # View individual leave request
    path(
        "requests/<int:pk>/",
        LeaveRequestDetailView.as_view(),
        name="leave-request-detail",
    ),

    # Approve / reject / cancel
    path(
        "requests/<int:pk>/<str:action>/",
        LeaveRequestActionView.as_view(),
        name="leave-request-action",
    ),
]
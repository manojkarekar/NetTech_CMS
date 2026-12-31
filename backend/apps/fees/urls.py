from django.urls import path

from backend.apps.fees.views import (
    FeeSummaryView,
    StudentFeeDetailView,
    StudentFeeListView,
    StudentFeesView,
    StudentPaymentDetailView,
    StudentPaymentListView,
    StudentPaymentSubmitView,
)

urlpatterns = [
    path(
        "student/",
        StudentFeesView.as_view(),
        name="student-fees",
    ),
    path(
        "payments/submit/",
        StudentPaymentSubmitView.as_view(),
        name="student-payment-submit",
    ),
    path(
        "payments/",
        StudentPaymentListView.as_view(),
        name="fee-payment-list",
    ),
    path(
        "payments/<int:pk>/",
        StudentPaymentDetailView.as_view(),
        name="fee-payment-detail",
    ),
    path(
        "student-fees/",
        StudentFeeListView.as_view(),
        name="student-fee-list",
    ),
    path(
        "student-fees/<int:pk>/",
        StudentFeeDetailView.as_view(),
        name="student-fee-detail",
    ),
    path(
        "summary/",
        FeeSummaryView.as_view(),
        name="fee-summary",
    ),
]
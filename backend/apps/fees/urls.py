from django.urls import path

from backend.apps.fees.views import (
    StudentFeesView,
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
]
from django.urls import path

from backend.apps.certificates.views import (
    HRCertificateUploadView,
    StudentCertificateListView,
    StudentCertificateDownloadView,
)

urlpatterns = [

    path(
        "hr/upload/",
        HRCertificateUploadView.as_view(),
        name="hr-certificate-upload",
    ),

    path(
        "student/",
        StudentCertificateListView.as_view(),
        name="student-certificates",
    ),

    path(
        "student/<int:pk>/download/",
        StudentCertificateDownloadView.as_view(),
        name="student-certificate-download",
    ),
]
from django.urls import path

from backend.apps.reports.views import ReportExportCSVView, ReportPreviewView

urlpatterns = [
    path("preview/", ReportPreviewView.as_view(), name="report-preview"),
    path("export/csv/", ReportExportCSVView.as_view(), name="report-export-csv"),
]
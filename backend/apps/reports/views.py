from django.http import HttpResponse
from rest_framework import status
from rest_framework.permissions import BasePermission
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.accounts.models import UserBranchRole
from backend.apps.reports.services import (
    ReportService,
    UnsupportedReportTypeError,
    parse_report_date,
)

SUPER_ADMIN_CODES = {
    "SUPER_ADMIN",
    "SUPERADMIN",
    "SUPER_ADMINISTRATOR",
    "SUPER ADMINISTRATOR",
}


def _normalize_role(code):
    return str(code or "").strip().upper().replace("-", "_")


def is_super_admin(user):
    if not user or not user.is_authenticated:
        return False
    if user.is_superuser:
        return True
    codes = UserBranchRole.objects.filter(
        user=user,
        is_active=True,
        role__is_active=True,
    ).values_list("role__code", flat=True)
    return any(_normalize_role(c) in SUPER_ADMIN_CODES for c in codes)


class IsSuperAdmin(BasePermission):
    def has_permission(self, request, view):
        return is_super_admin(request.user)


class ReportPreviewView(APIView):
    permission_classes = [IsSuperAdmin]

    def get(self, request):
        report_type = request.query_params.get("type", "Admissions")
        branch = request.query_params.get("branch", "All Branches").strip()
        from_date = parse_report_date(request.query_params.get("from_date", ""))
        to_date = parse_report_date(request.query_params.get("to_date", ""))

        try:
            payload = ReportService.get_preview_payload(
                report_type=report_type,
                branch=branch,
                from_date=from_date,
                to_date=to_date,
            )
        except UnsupportedReportTypeError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

        return Response(payload)


class ReportExportCSVView(APIView):
    permission_classes = [IsSuperAdmin]

    def get(self, request):
        report_type = request.query_params.get("type", "Admissions")
        branch = request.query_params.get("branch", "All Branches").strip()
        from_date = parse_report_date(request.query_params.get("from_date", ""))
        to_date = parse_report_date(request.query_params.get("to_date", ""))

        try:
            filename, csv_bytes = ReportService.generate_csv_bytes(
                report_type=report_type,
                branch=branch,
                from_date=from_date,
                to_date=to_date,
                exported_by=request.user,
                write_audit_log=True,
            )
        except UnsupportedReportTypeError as exc:
            return Response({"detail": str(exc)}, status=status.HTTP_400_BAD_REQUEST)

        response = HttpResponse(csv_bytes, content_type="text/csv; charset=utf-8")
        response["Content-Disposition"] = f'attachment; filename="{filename}"'
        return response
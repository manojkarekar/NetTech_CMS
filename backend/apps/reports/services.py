import csv
from datetime import datetime
from decimal import Decimal
import io

from django.apps import apps
from django.core.exceptions import FieldError
from django.db.models import Q

from backend.apps.reports.models import ReportExportLog

REPORT_CONFIG = {
    "Admissions": {
        "log_type": "admissions",
        "filename": "admissions-report.csv",
        "columns": [
            {"key": "applicant", "label": "Applicant"},
            {"key": "branch", "label": "Branch"},
            {"key": "course", "label": "Course"},
            {"key": "source", "label": "Source"},
            {"key": "date", "label": "Admission Date", "date": True},
            {"key": "status", "label": "Status", "badge": True},
        ],
    },
    "Students": {
        "log_type": "students",
        "filename": "students-report.csv",
        "columns": [
            {"key": "studentId", "label": "Student ID"},
            {"key": "name", "label": "Student Name"},
            {"key": "branch", "label": "Branch"},
            {"key": "course", "label": "Course"},
            {"key": "contact", "label": "Contact"},
            {"key": "feeStatus", "label": "Fee Status", "badge": True},
        ],
    },
    "Employees": {
        "log_type": "employees",
        "filename": "employees-report.csv",
        "columns": [
            {"key": "employee", "label": "Employee"},
            {"key": "department", "label": "Department"},
            {"key": "branch", "label": "Branch"},
            {"key": "designation", "label": "Designation"},
            {"key": "status", "label": "Status", "badge": True},
        ],
    },
    "Fees & Payments": {
        "log_type": "fees",
        "filename": "fees-and-payments-report.csv",
        "columns": [
            {"key": "receiptId", "label": "Receipt ID"},
            {"key": "student", "label": "Student"},
            {"key": "branch", "label": "Branch"},
            {"key": "amount", "label": "Amount"},
            {"key": "method", "label": "Payment Method"},
            {"key": "status", "label": "Status", "badge": True},
        ],
    },
}


class UnsupportedReportTypeError(ValueError):
    """Raised when an unknown report type is requested."""


def parse_report_date(value):
    if not value:
        return None
    cleaned = str(value).strip()
    if not cleaned:
        return None
    try:
        return datetime.strptime(cleaned, "%Y-%m-%d").date()
    except ValueError:
        return None


def _model_has_field(model, field_name):
    return any(field.name == field_name for field in model._meta.get_fields())


def _branch_label(obj):
    if obj is None:
        return "Unassigned"
    branch = getattr(obj, "branch", None)
    if branch is None:
        return getattr(obj, "branch_name", None) or "Unassigned"
    return (
        getattr(branch, "name", None)
        or getattr(branch, "code", None)
        or str(branch)
    )


def _course_label(obj):
    course = getattr(obj, "course", None)
    if course is not None:
        return (
            getattr(course, "name", None)
            or getattr(course, "title", None)
            or str(course)
        )
    return getattr(obj, "course_name", None) or "-"


def _student_label(student):
    if student is None:
        return "-"
    user = getattr(student, "user", None)
    full_name = ""
    if user and hasattr(user, "get_full_name"):
        full_name = user.get_full_name().strip()
    return (
        getattr(student, "full_name", None)
        or getattr(student, "name", None)
        or full_name
        or getattr(user, "email", None)
        or f"Student #{student.pk}"
    )


def _apply_branch_and_date_filters(
    qs,
    branch,
    from_date,
    to_date,
    branch_lookup="branch",
    date_field="created_at",
):
    if branch and branch != "All Branches":
        try:
            qs = qs.filter(
                Q(**{f"{branch_lookup}__name__iexact": branch})
                | Q(**{f"{branch_lookup}__code__iexact": branch})
            )
        except FieldError:
            pass

    if from_date:
        try:
            qs = qs.filter(**{f"{date_field}__date__gte": from_date})
        except FieldError:
            qs = qs.filter(**{f"{date_field}__gte": from_date})

    if to_date:
        try:
            qs = qs.filter(**{f"{date_field}__date__lte": to_date})
        except FieldError:
            qs = qs.filter(**{f"{date_field}__lte": to_date})

    return qs


class ReportService:
    @staticmethod
    def get_config(report_type):
        cleaned = (report_type or "").strip()
        if cleaned not in REPORT_CONFIG:
            raise UnsupportedReportTypeError(
                f"Unsupported report type '{report_type}'."
            )
        return cleaned, REPORT_CONFIG[cleaned]

    @classmethod
    def build_rows(cls, report_type, branch="All Branches", from_date=None, to_date=None):
        report_key, _ = cls.get_config(report_type)

        if report_key == "Admissions":
            return cls._build_admissions_rows(branch, from_date, to_date)
        if report_key == "Students":
            return cls._build_students_rows(branch, from_date, to_date)
        if report_key == "Employees":
            return cls._build_employees_rows(branch, from_date, to_date)
        if report_key == "Fees & Payments":
            return cls._build_fees_rows(branch, from_date, to_date)
        return []

    @classmethod
    def get_preview_payload(
        cls, report_type, branch="All Branches", from_date=None, to_date=None
    ):
        report_key, config = cls.get_config(report_type)
        rows = cls.build_rows(
            report_type=report_key,
            branch=branch,
            from_date=from_date,
            to_date=to_date,
        )
        return {
            "report_type": report_key,
            "count": len(rows),
            "columns": config["columns"],
            "results": rows,
        }

    @classmethod
    def generate_csv_bytes(
        cls,
        report_type,
        branch="All Branches",
        from_date=None,
        to_date=None,
        exported_by=None,
        write_audit_log=True,
    ):
        report_key, config = cls.get_config(report_type)
        rows = cls.build_rows(
            report_type=report_key,
            branch=branch,
            from_date=from_date,
            to_date=to_date,
        )

        if write_audit_log:
            ReportExportLog.objects.create(
                report_type=config["log_type"],
                branch=branch or "All Branches",
                from_date=from_date,
                to_date=to_date,
                row_count=len(rows),
                exported_by=exported_by,
            )

        buffer = io.StringIO()
        buffer.write("\uFEFF")
        writer = csv.writer(buffer)

        columns = config["columns"]
        writer.writerow([col["label"] for col in columns])

        for row in rows:
            formatted_row = []
            for col in columns:
                key = col["key"]
                value = row.get(key, "")
                if key == "amount" and value not in ("", None):
                    try:
                        value = f"₹{Decimal(str(value)):,.0f}"
                    except Exception:
                        pass
                formatted_row.append(value)
            writer.writerow(formatted_row)

        return config["filename"], buffer.getvalue().encode("utf-8")

    @staticmethod
    def _build_admissions_rows(branch, from_date, to_date):
        Admission = apps.get_model("admissions", "Admission")
        select_related = []
        for field in ("branch", "course"):
            if _model_has_field(Admission, field):
                select_related.append(field)

        qs = Admission.objects.select_related(*select_related)
        date_field = (
            "admission_date"
            if _model_has_field(Admission, "admission_date")
            else "created_at"
        )
        qs = _apply_branch_and_date_filters(
            qs, branch, from_date, to_date, date_field=date_field
        )

        rows = []
        for obj in qs.order_by("-id"):
            dt = getattr(obj, "admission_date", None) or getattr(
                obj, "created_at", None
            )
            rows.append(
                {
                    "id": obj.id,
                    "applicant": getattr(obj, "applicant_name", None)
                    or getattr(obj, "name", None)
                    or str(obj),
                    "branch": _branch_label(obj),
                    "course": _course_label(obj),
                    "source": getattr(obj, "source", None) or "Website",
                    "date": dt.strftime("%Y-%m-%d") if dt else "",
                    "status": getattr(obj, "status", None) or "In Review",
                }
            )
        return rows

    @staticmethod
    def _build_students_rows(branch, from_date, to_date):
        Student = apps.get_model("students", "Student")
        select_related = []
        for field in ("branch", "course", "user", "fee_account"):
            if _model_has_field(Student, field):
                select_related.append(field)

        qs = Student.objects.select_related(*select_related)
        qs = _apply_branch_and_date_filters(
            qs, branch, from_date, to_date, date_field="created_at"
        )

        rows = []
        for obj in qs.order_by("-id"):
            dt = getattr(obj, "created_at", None)
            fee_account = getattr(obj, "fee_account", None)
            if fee_account is not None:
                balance = getattr(fee_account, "balance_due", None)
                if balance is None:
                    total_fees = getattr(fee_account, "total_fees", Decimal("0.00")) or Decimal("0.00")
                    paid_amount = getattr(fee_account, "paid_amount", Decimal("0.00")) or Decimal("0.00")
                    balance = total_fees - paid_amount
                fee_status = "Paid" if Decimal(str(balance)) <= Decimal("0.00") else "Pending"
            else:
                fee_status = "Pending"

            user = getattr(obj, "user", None)
            rows.append(
                {
                    "id": obj.id,
                    "studentId": getattr(obj, "admission_number", None)
                    or getattr(obj, "student_code", None)
                    or f"NI-{obj.id}",
                    "name": _student_label(obj),
                    "branch": _branch_label(obj),
                    "course": _course_label(obj),
                    "contact": getattr(obj, "email", None)
                    or getattr(user, "email", None)
                    or "-",
                    "date": dt.strftime("%Y-%m-%d") if dt else "",
                    "feeStatus": fee_status,
                }
            )
        return rows

    @staticmethod
    def _build_employees_rows(branch, from_date, to_date):
        UserBranchRole = apps.get_model("accounts", "UserBranchRole")
        qs = UserBranchRole.objects.select_related("user", "branch", "role").filter(
            is_active=True
        )
        qs = _apply_branch_and_date_filters(
            qs, branch, from_date, to_date, date_field="created_at"
        )

        rows = []
        for idx, ubr in enumerate(qs.order_by("-id"), start=1):
            user = ubr.user
            full_name = (
                user.get_full_name().strip()
                if hasattr(user, "get_full_name")
                else ""
            )
            rows.append(
                {
                    "id": ubr.id or idx,
                    "employee": full_name or getattr(user, "email", str(user)),
                    "department": getattr(ubr.role, "department", None)
                    or "Operations",
                    "branch": _branch_label(ubr),
                    "designation": getattr(ubr.role, "name", None)
                    or getattr(ubr.role, "code", "Staff"),
                    "date": ubr.created_at.strftime("%Y-%m-%d")
                    if getattr(ubr, "created_at", None)
                    else "",
                    "status": "Active" if ubr.is_active else "Inactive",
                }
            )
        return rows

    @staticmethod
    def _build_fees_rows(branch, from_date, to_date):
        FeePayment = apps.get_model("fees", "FeePayment")
        qs = FeePayment.objects.select_related(
            "fee_account",
            "fee_account__student",
            "fee_account__student__branch",
            "fee_account__student__user",
        )
        qs = _apply_branch_and_date_filters(
            qs,
            branch,
            from_date,
            to_date,
            branch_lookup="fee_account__student__branch",
            date_field="payment_date",
        )

        rows = []
        for obj in qs.order_by("-payment_date", "-id"):
            student = getattr(getattr(obj, "fee_account", None), "student", None)
            rows.append(
                {
                    "id": obj.id,
                    "receiptId": obj.receipt_number,
                    "student": _student_label(student),
                    "branch": _branch_label(student),
                    "amount": str(obj.amount),
                    "method": obj.get_payment_method_display()
                    if hasattr(obj, "get_payment_method_display")
                    else obj.payment_method,
                    "date": obj.payment_date.strftime("%Y-%m-%d")
                    if obj.payment_date
                    else "",
                    "status": obj.get_status_display()
                    if hasattr(obj, "get_status_display")
                    else obj.status,
                }
            )
        return rows
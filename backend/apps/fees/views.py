from decimal import Decimal
import uuid

from django.core.exceptions import FieldError
from django.db import transaction
from django.db.models import Q, Sum
from rest_framework import generics, status
from rest_framework.exceptions import NotFound
from rest_framework.permissions import BasePermission, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.accounts.models import UserBranchRole
from backend.apps.fees.models import FeePayment, StudentFee
from backend.apps.fees.serializers import (
    StudentFeeSerializer,
    StudentPaymentCreateSerializer,
    SuperAdminFeePaymentSerializer,
)
from backend.apps.students.models import Student

SUPER_ADMIN_CODES = {
    "SUPER_ADMIN",
    "SUPERADMIN",
    "SUPER_ADMINISTRATOR",
    "SUPER ADMINISTRATOR",
}


def _normalize_role_code(code):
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
    return any(_normalize_role_code(code) in SUPER_ADMIN_CODES for code in codes)


class IsSuperAdmin(BasePermission):
    def has_permission(self, request, view):
        return is_super_admin(request.user)


def get_active_student_fee_account(user):
    student = Student.objects.filter(
        user=user,
        status="ACTIVE",
    ).first()

    if not student:
        raise NotFound("Active student profile not found.")

    fee_account = StudentFee.objects.filter(
        student=student,
    ).first()

    if not fee_account:
        raise NotFound(
            "Fee account not found. Please contact the institute."
        )

    return fee_account


def _model_has_field(model, field_name):
    return any(f.name == field_name for f in model._meta.get_fields())


def _student_search_q(search):
    q = Q(receipt_number__icontains=search) | Q(
        transaction_reference__icontains=search
    )
    if _model_has_field(Student, "full_name"):
        q |= Q(fee_account__student__full_name__icontains=search)
    if _model_has_field(Student, "name"):
        q |= Q(fee_account__student__name__icontains=search)
    if _model_has_field(Student, "first_name"):
        q |= Q(fee_account__student__first_name__icontains=search)
    if _model_has_field(Student, "last_name"):
        q |= Q(fee_account__student__last_name__icontains=search)
    if _model_has_field(Student, "admission_number"):
        q |= Q(fee_account__student__admission_number__icontains=search)
    if _model_has_field(Student, "user"):
        q |= Q(fee_account__student__user__email__icontains=search)
    return q


def _apply_branch_filter(qs, prefix, branch_param):
    if not branch_param or branch_param.lower() == "all":
        return qs
    if not _model_has_field(Student, "branch"):
        return qs
    try:
        return qs.filter(
            Q(**{f"{prefix}branch__name__iexact": branch_param})
            | Q(**{f"{prefix}branch__code__iexact": branch_param})
        )
    except FieldError:
        return qs


def _base_payments_queryset(request):
    select_related_fields = ["fee_account", "fee_account__student"]
    if _model_has_field(Student, "branch"):
        select_related_fields.append("fee_account__student__branch")
    if _model_has_field(Student, "user"):
        select_related_fields.append("fee_account__student__user")

    qs = FeePayment.objects.select_related(*select_related_fields)

    search = request.query_params.get("search", "").strip()
    status_param = request.query_params.get("status", "").strip()
    branch_param = request.query_params.get("branch", "").strip()

    if status_param and status_param.upper() != "ALL":
        qs = qs.filter(status__iexact=status_param)

    qs = _apply_branch_filter(qs, "fee_account__student__", branch_param)

    if search:
        qs = qs.filter(_student_search_q(search))

    return qs.order_by("-payment_date", "-id")


class StudentFeesView(generics.RetrieveAPIView):
    serializer_class = StudentFeeSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return get_active_student_fee_account(self.request.user)


class StudentPaymentSubmitView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        fee_account = get_active_student_fee_account(request.user)

        serializer = StudentPaymentCreateSerializer(
            data=request.data,
            context={"fee_account": fee_account},
        )
        serializer.is_valid(raise_exception=True)

        with transaction.atomic():
            payment = serializer.save(
                fee_account=fee_account,
                receipt_number=f"FEE-{uuid.uuid4().hex[:12].upper()}",
                status="PENDING",
            )

        return Response(
            {
                "message": (
                    "Payment submitted successfully. "
                    "Waiting for institute verification."
                ),
                "payment": {
                    "id": payment.id,
                    "receipt": payment.receipt_number,
                    "amount": payment.amount,
                    "payment_date": payment.payment_date,
                    "payment_method": payment.payment_method,
                    "transaction_reference": getattr(
                        payment,
                        "transaction_reference",
                        None,
                    ),
                    "status": payment.status,
                },
            },
            status=status.HTTP_201_CREATED,
        )


class StudentPaymentListView(generics.ListAPIView):
    serializer_class = SuperAdminFeePaymentSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        return _base_payments_queryset(self.request)


class StudentPaymentDetailView(generics.RetrieveAPIView):
    serializer_class = SuperAdminFeePaymentSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        return _base_payments_queryset(self.request)


class StudentFeeListView(generics.ListAPIView):
    serializer_class = StudentFeeSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        select_related_fields = ["student"]
        if _model_has_field(Student, "branch"):
            select_related_fields.append("student__branch")
        if _model_has_field(Student, "user"):
            select_related_fields.append("student__user")

        return (
            StudentFee.objects.select_related(*select_related_fields)
            .prefetch_related("payments")
            .order_by("-updated_at", "-id")
        )


class StudentFeeDetailView(generics.RetrieveAPIView):
    serializer_class = StudentFeeSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        select_related_fields = ["student"]
        if _model_has_field(Student, "branch"):
            select_related_fields.append("student__branch")
        if _model_has_field(Student, "user"):
            select_related_fields.append("student__user")

        return StudentFee.objects.select_related(*select_related_fields).prefetch_related(
            "payments"
        )


class FeeSummaryView(APIView):
    permission_classes = [IsSuperAdmin]

    def get(self, request):
        payments_qs = _base_payments_queryset(request)

        fee_collection = (
            payments_qs.filter(status=FeePayment.Status.PAID).aggregate(
                total=Sum("amount")
            )["total"]
            or Decimal("0.00")
        )

        pending_payments = (
            payments_qs.filter(status=FeePayment.Status.PENDING).aggregate(
                total=Sum("amount")
            )["total"]
            or Decimal("0.00")
        )

        fees_qs = StudentFee.objects.all()
        branch_param = request.query_params.get("branch", "").strip()
        fees_qs = _apply_branch_filter(fees_qs, "student__", branch_param)

        branch_revenue = (
            fees_qs.aggregate(total=Sum("total_fees"))["total"]
            or Decimal("0.00")
        )

        return Response(
            {
                "fee_collection": fee_collection,
                "pending_payments": pending_payments,
                "branch_revenue": branch_revenue,
            }
        )
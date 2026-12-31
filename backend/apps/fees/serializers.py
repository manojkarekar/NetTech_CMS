from decimal import Decimal
from django.db.models import Sum
from rest_framework import serializers

from backend.apps.fees.models import (
    FeePayment,
    StudentFee,
)


def _resolve_student_name(student):
    if not student:
        return ""
    return (
        getattr(student, "name", None)
        or getattr(student, "full_name", None)
        or getattr(getattr(student, "user", None), "get_full_name", lambda: "")()
        or getattr(getattr(student, "user", None), "email", None)
        or f"Student #{student.pk}"
    )


def _resolve_branch_name(student):
    if not student:
        return ""
    branch = getattr(student, "branch", None)
    if branch is None:
        return ""
    return (
        getattr(branch, "name", None)
        or getattr(branch, "code", None)
        or str(branch)
    )


class FeePaymentSerializer(serializers.ModelSerializer):
    method = serializers.CharField(
        source="payment_method",
        read_only=True,
    )

    receipt = serializers.CharField(
        source="receipt_number",
        read_only=True,
    )

    date = serializers.DateField(
        source="payment_date",
        read_only=True,
    )

    class Meta:
        model = FeePayment
        fields = [
            "id",
            "receipt",
            "date",
            "method",
            "amount",
            "status",
            "transaction_reference",
        ]


class SuperAdminFeePaymentSerializer(serializers.ModelSerializer):
    receipt_id = serializers.CharField(
        source="receipt_number",
        read_only=True,
    )

    student = serializers.IntegerField(
        source="fee_account.student_id",
        read_only=True,
    )

    student_name = serializers.SerializerMethodField()
    branch_name = serializers.SerializerMethodField()

    method = serializers.CharField(
        source="payment_method",
        read_only=True,
    )

    date = serializers.DateField(
        source="payment_date",
        read_only=True,
    )

    class Meta:
        model = FeePayment
        fields = [
            "id",
            "fee_account",
            "receipt_id",
            "student",
            "student_name",
            "branch_name",
            "amount",
            "method",
            "payment_method",
            "date",
            "payment_date",
            "status",
            "transaction_reference",
            "created_at",
        ]
        read_only_fields = fields

    def get_student_name(self, obj):
        fee_account = getattr(obj, "fee_account", None)
        return _resolve_student_name(getattr(fee_account, "student", None))

    def get_branch_name(self, obj):
        fee_account = getattr(obj, "fee_account", None)
        return _resolve_branch_name(getattr(fee_account, "student", None))


class StudentFeeSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()
    branch_name = serializers.SerializerMethodField()

    amount_paid = serializers.SerializerMethodField()

    pending_balance = serializers.SerializerMethodField()

    payments = FeePaymentSerializer(
        many=True,
        read_only=True,
    )

    next_instalment = serializers.DateField(
        source="next_installment_date",
        allow_null=True,
        read_only=True,
    )

    class Meta:
        model = StudentFee
        fields = [
            "id",
            "student",
            "student_name",
            "branch_name",
            "total_fees",
            "amount_paid",
            "pending_balance",
            "next_instalment",
            "payments",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields

    def get_student_name(self, obj):
        return _resolve_student_name(getattr(obj, "student", None))

    def get_branch_name(self, obj):
        return _resolve_branch_name(getattr(obj, "student", None))

    def get_amount_paid(self, obj):
        total = obj.payments.filter(status="PAID").aggregate(
            total=Sum("amount")
        )["total"]
        return total or Decimal("0.00")

    def get_pending_balance(self, obj):
        paid = self.get_amount_paid(obj)
        total_fees = obj.total_fees or Decimal("0.00")
        return max(total_fees - paid, Decimal("0.00"))


class StudentPaymentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeePayment
        fields = [
            "amount",
            "payment_date",
            "payment_method",
            "transaction_reference",
        ]

    def validate_amount(self, value):
        fee_account = self.context["fee_account"]

        paid = (
            fee_account.payments.filter(status="PAID").aggregate(
                total=Sum("amount")
            )["total"]
            or Decimal("0.00")
        )

        total_fees = fee_account.total_fees or Decimal("0.00")
        pending_balance = total_fees - paid

        if value <= Decimal("0.00"):
            raise serializers.ValidationError(
                "Payment amount must be greater than zero."
            )

        if value > pending_balance:
            raise serializers.ValidationError(
                "Payment amount cannot exceed the pending balance."
            )

        return value


class StudentFeePaymentSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeePayment
        fields = [
            "amount",
            "payment_date",
            "payment_method",
        ]

    def validate_amount(self, value):
        if value <= Decimal("0.00"):
            raise serializers.ValidationError(
                "Payment amount must be greater than zero."
            )
        return value
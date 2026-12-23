from django.db.models import Sum
from rest_framework import serializers

from backend.apps.fees.models import (
    StudentFee,
    FeePayment,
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
        ]


class StudentFeeSerializer(serializers.ModelSerializer):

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
            "total_fees",
            "amount_paid",
            "pending_balance",
            "next_instalment",
            "payments",
        ]

    def get_amount_paid(self, obj):

        total = obj.payments.filter(
            status="PAID"
        ).aggregate(
            total=Sum("amount")
        )["total"]

        return total or 0

    def get_pending_balance(self, obj):

        paid = self.get_amount_paid(obj)

        return max(
            obj.total_fees - paid,
            0,
        )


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

        paid = fee_account.payments.filter(
            status="PAID"
        ).aggregate(
            total=Sum("amount")
        )["total"] or 0

        pending_balance = fee_account.total_fees - paid

        if value <= 0:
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
        if value <= 0:
            raise serializers.ValidationError(
                "Payment amount must be greater than zero."
            )
        return value
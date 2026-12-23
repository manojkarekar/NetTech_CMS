from django.contrib import admin
from backend.apps.fees.models import StudentFee, FeePayment


@admin.register(StudentFee)
class StudentFeeAdmin(admin.ModelAdmin):

    list_display = (
        "student",
        "total_fees",
        "next_installment_date",
    )

    search_fields = (
        "student__user__email",
    )


@admin.register(FeePayment)
class FeePaymentAdmin(admin.ModelAdmin):

    list_display = (
        "receipt_number",
        "fee_account",
        "amount",
        "payment_date",
        "payment_method",
        "status",
    )

    list_filter = (
        "payment_method",
        "status",
        "payment_date",
    )

    search_fields = (
        "receipt_number",
        "fee_account__student__user__email",
    )
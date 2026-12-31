from decimal import Decimal
from django.db import models
from django.db.models import Sum


class StudentFee(models.Model):
    student = models.OneToOneField(
        "students.Student",
        on_delete=models.CASCADE,
        related_name="fee_account",
    )

    total_fees = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    next_installment_date = models.DateField(
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "student_fees"
        ordering = ["-updated_at", "-id"]

    def __str__(self):
        return f"{self.student} - Fees"

    @property
    def paid_amount(self) -> Decimal:
        agg = self.payments.filter(status=FeePayment.Status.PAID).aggregate(
            total=Sum("amount")
        )
        return agg["total"] or Decimal("0.00")

    @property
    def pending_payments_amount(self) -> Decimal:
        agg = self.payments.filter(status=FeePayment.Status.PENDING).aggregate(
            total=Sum("amount")
        )
        return agg["total"] or Decimal("0.00")

    @property
    def balance_due(self) -> Decimal:
        due = (self.total_fees or Decimal("0.00")) - self.paid_amount
        return due if due > Decimal("0.00") else Decimal("0.00")


class FeePayment(models.Model):
    class Status(models.TextChoices):
        PAID = "PAID", "Paid"
        PENDING = "PENDING", "Pending"
        FAILED = "FAILED", "Failed"

    class PaymentMethod(models.TextChoices):
        UPI = "UPI", "UPI"
        CASH = "CASH", "Cash"
        BANK_TRANSFER = "BANK_TRANSFER", "Bank Transfer"
        CARD = "CARD", "Card"
        ONLINE = "ONLINE", "Online"

    fee_account = models.ForeignKey(
        StudentFee,
        on_delete=models.CASCADE,
        related_name="payments",
    )

    receipt_number = models.CharField(
        max_length=50,
        unique=True,
    )

    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    payment_date = models.DateField()

    payment_method = models.CharField(
        max_length=20,
        choices=PaymentMethod.choices,
    )

    transaction_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "fee_payments"
        ordering = ["-payment_date", "-id"]
        indexes = [
            models.Index(fields=["status", "payment_date"]),
        ]

    def __str__(self):
        return self.receipt_number
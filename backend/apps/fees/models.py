from django.db import models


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

    def __str__(self):
        return f"{self.student} - Fees"


class FeePayment(models.Model):

    STATUS_CHOICES = [
        ("PAID", "Paid"),
        ("PENDING", "Pending"),
        ("FAILED", "Failed"),
    ]

    PAYMENT_METHOD_CHOICES = [
        ("UPI", "UPI"),
        ("CASH", "Cash"),
        ("BANK_TRANSFER", "Bank Transfer"),
        ("CARD", "Card"),
        ("ONLINE", "Online"),
    ]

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
        choices=PAYMENT_METHOD_CHOICES,
    )

    transaction_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True,
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PENDING",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        ordering = ["-payment_date", "-id"]

    def __str__(self):
        return self.receipt_number
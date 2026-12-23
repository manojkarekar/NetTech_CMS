from django.conf import settings
from django.db import models


class Notification(models.Model):

    class NotificationType(models.TextChoices):
        PAYMENT = "PAYMENT", "Payment"
        DOUBT = "DOUBT", "Doubt Reply"
        EXAM = "EXAM", "Examination"
        ASSIGNMENT = "ASSIGNMENT", "Assignment"
        ANNOUNCEMENT = "ANNOUNCEMENT", "Announcement"
        GENERAL = "GENERAL", "General"

    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notifications"
    )

    notification_type = models.CharField(
        max_length=20,
        choices=NotificationType.choices,
        default=NotificationType.GENERAL
    )

    title = models.CharField(max_length=255)

    message = models.TextField()

    related_url = models.CharField(
        max_length=500,
        blank=True,
        null=True
    )

    extra_data = models.JSONField(
        default=dict,
        blank=True
    )

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["recipient", "is_read"]),
            models.Index(fields=["recipient", "created_at"]),
        ]

    def __str__(self):
        return f"{self.title} - {self.recipient}"
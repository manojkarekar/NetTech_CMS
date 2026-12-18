from django.db import models

from backend.apps.common.models import TimeStampedModel


class Branch(TimeStampedModel):
    """Institute branch (e.g., Andheri, Dadar, Thane, Borivali) for data isolation."""

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    code = models.CharField(max_length=32, unique=True)
    name = models.CharField(max_length=150)
    address = models.TextField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    class Meta:
        db_table = "branches"
        ordering = ["name"]
        verbose_name_plural = "branches"
        indexes = [
            models.Index(fields=["status"], name="idx_branches_status"),
        ]

    def __str__(self):
        return f"{self.code} - {self.name}"

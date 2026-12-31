from django.conf import settings
from django.db import models


class ReportExportLog(models.Model):
    REPORT_CHOICES = [
        ("admissions", "Admissions"),
        ("students", "Students"),
        ("employees", "Employees"),
        ("fees", "Fees & Payments"),
    ]

    report_type = models.CharField(max_length=32, choices=REPORT_CHOICES)
    branch = models.CharField(max_length=100, blank=True, default="All Branches")
    from_date = models.DateField(null=True, blank=True)
    to_date = models.DateField(null=True, blank=True)
    row_count = models.PositiveIntegerField(default=0)
    exported_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="report_exports",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at", "-id"]

    def __str__(self):
        return f"{self.report_type} ({self.created_at:%Y-%m-%d})"
from django.db import models
from django.conf import settings

from backend.apps.branches.models import Branch
from backend.apps.students.models import Student
from backend.apps.batches.models import Batch


class Attendance(models.Model):

    class Status(models.TextChoices):
        PRESENT = "PRESENT", "Present"
        ABSENT = "ABSENT", "Absent"
        LATE = "LATE", "Late"
        LEAVE = "LEAVE", "Leave"

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="attendance_records"
    )

    batch = models.ForeignKey(
        Batch,
        on_delete=models.CASCADE,
        related_name="attendance_records"
    )

    branch = models.ForeignKey(
        Branch,
        on_delete=models.PROTECT,
        related_name="attendance_records"
    )

    date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ABSENT
    )

    check_in = models.TimeField(
        null=True,
        blank=True
    )

    check_out = models.TimeField(
        null=True,
        blank=True
    )

    remarks = models.TextField(
        blank=True
    )

    marked_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="marked_attendance"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        db_table = "attendance"
        ordering = ["-date", "student__name"]

        constraints = [
            models.UniqueConstraint(
                fields=["student", "batch", "date"],
                name="unique_student_batch_attendance_per_day"
            )
        ]

        indexes = [
            models.Index(fields=["date", "batch"]),
            models.Index(fields=["student", "date"]),
            models.Index(fields=["branch", "date"]),
        ]

    def __str__(self):
        return f"{self.student.name} - {self.batch.name} - {self.date} - {self.status}"
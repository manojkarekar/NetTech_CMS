
from django.db import models

from backend.apps.branches.models import Branch
from backend.apps.courses.models import Course
from backend.apps.students.models import Student


class Batch(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        UPCOMING = "UPCOMING", "Upcoming"
        COMPLETED = "COMPLETED", "Completed"
        CANCELLED = "CANCELLED", "Cancelled"

    name = models.CharField(max_length=150)
    code = models.CharField(max_length=30, unique=True)

    course = models.ForeignKey(
        Course,
        on_delete=models.PROTECT,
        related_name="batches",
    )

    branch = models.ForeignKey(
        Branch,
        on_delete=models.PROTECT,
        related_name="batches",
    )

    instructor = models.CharField(
        max_length=150,
        blank=True,
    )

    start_date = models.DateField()
    end_date = models.DateField()

    start_time = models.TimeField()
    end_time = models.TimeField()

    days = models.CharField(
        max_length=100,
        blank=True,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.UPCOMING,
    )

    students = models.ManyToManyField(
        Student,
        through="BatchStudent",
        related_name="batches",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "batches"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.code})"


class BatchStudent(models.Model):

    batch = models.ForeignKey(
        Batch,
        on_delete=models.CASCADE,
        related_name="enrollments",
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="batch_enrollments",
    )

    enrolled_at = models.DateTimeField(
        auto_now_add=True,
    )

    is_active = models.BooleanField(
        default=True,
    )

    class Meta:
        db_table = "batch_students"
        unique_together = ("batch", "student")
        ordering = ["-enrolled_at"]

    def __str__(self):
        return f"{self.student.name} - {self.batch.name}"

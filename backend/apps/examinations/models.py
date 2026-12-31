from django.conf import settings
from django.db import models


class Examination(models.Model):
    class Status(models.TextChoices):
        UPCOMING = "UPCOMING", "Upcoming"
        COMPLETED = "COMPLETED", "Completed"
        PUBLISHED = "PUBLISHED", "Published"
        CANCELLED = "CANCELLED", "Cancelled"

    title = models.CharField(max_length=200)

    batch = models.ForeignKey(
        "batches.Batch",
        on_delete=models.CASCADE,
        related_name="examinations",
    )

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.PROTECT,
        related_name="examinations",
        null=True,
        blank=True,
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_examinations",
    )

    exam_date = models.DateField()

    start_time = models.TimeField(default="10:00:00")
    end_time = models.TimeField(default="11:30:00")

    max_marks = models.DecimalField(
        max_digits=6,
        decimal_places=2,
        default=100,
    )

    pending_evaluations = models.PositiveIntegerField(default=0)

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.UPCOMING,
    )

    remarks = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "examinations"
        ordering = ["-exam_date", "start_time"]

    def __str__(self):
        batch_label = getattr(self.batch, "code", None) or getattr(self.batch, "name", self.batch_id)
        return f"{self.title} ({batch_label})"


class StudentExamination(models.Model):
    class Status(models.TextChoices):
        UPCOMING = "UPCOMING", "Upcoming"
        PUBLISHED = "PUBLISHED", "Published"
        CANCELLED = "CANCELLED", "Cancelled"

    examination = models.ForeignKey(
        Examination,
        on_delete=models.CASCADE,
        related_name="student_examinations",
        null=True,
        blank=True,
    )

    student = models.ForeignKey(
        "students.Student",
        on_delete=models.CASCADE,
        related_name="examinations",
    )

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.PROTECT,
        related_name="student_examinations",
    )

    title = models.CharField(max_length=200)

    exam_date = models.DateField()

    start_time = models.TimeField()
    end_time = models.TimeField()

    max_marks = models.DecimalField(
        max_digits=6,
        decimal_places=2,
        default=100,
    )

    obtained_marks = models.DecimalField(
        max_digits=6,
        decimal_places=2,
        null=True,
        blank=True,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.UPCOMING,
    )

    remarks = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "student_examinations"
        ordering = ["exam_date", "start_time"]

    def __str__(self):
        student_name = getattr(self.student, "name", None) or getattr(self.student, "full_name", self.student_id)
        return f"{student_name} - {self.title}"

    @property
    def percentage(self):
        if self.obtained_marks is None or self.max_marks <= 0:
            return 0

        return round(
            float(self.obtained_marks) / float(self.max_marks) * 100,
            2,
        )
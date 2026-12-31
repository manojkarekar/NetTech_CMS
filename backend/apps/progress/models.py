from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class AcademicProgress(models.Model):
    class Status(models.TextChoices):
        ON_TRACK = "On Track", "On Track"
        NEEDS_SUPPORT = "Needs Support", "Needs Support"

    student = models.CharField(max_length=150)
    branch = models.ForeignKey(
        "branches.Branch",
        on_delete=models.CASCADE,
        related_name="academic_progress_records",
    )
    course = models.CharField(max_length=150)
    completion = models.PositiveSmallIntegerField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    trainer = models.CharField(max_length=150)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ON_TRACK,
    )
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-updated_at", "-id"]

    def __str__(self):
        return f"{self.student} - {self.course} ({self.completion}%)"
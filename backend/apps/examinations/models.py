
from django.db import models


class StudentExamination(models.Model):

    class Status(models.TextChoices):
        UPCOMING = "UPCOMING", "Upcoming"
        PUBLISHED = "PUBLISHED", "Published"
        CANCELLED = "CANCELLED", "Cancelled"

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
        return f"{self.student.name} - {self.title}"

    @property
    def percentage(self):
        if self.obtained_marks is None or self.max_marks <= 0:
            return 0

        return round(
            float(self.obtained_marks) / float(self.max_marks) * 100,
            2,
        )

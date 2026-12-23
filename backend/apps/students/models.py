
from django.db import models
from django.conf import settings

from backend.apps.branches.models import Branch


class Student(models.Model):

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="student_profile",
        null=True,
        blank=True,
    )

    branch = models.ForeignKey(
        Branch,
        on_delete=models.PROTECT,
        related_name="students",
    )

    name = models.CharField(max_length=150)
    student_class = models.CharField(max_length=50)
    section = models.CharField(max_length=20, blank=True)

    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)

    percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0,
    )

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "students"
        ordering = ["name"]

    def __str__(self):
        return f"{self.name} ({self.email})"


class StudentCourseProgress(models.Model):

    student = models.ForeignKey(
        "students.Student",
        on_delete=models.CASCADE,
        related_name="academic_progress",
    )

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.CASCADE,
        related_name="student_progress",
    )

    completion_percentage = models.PositiveSmallIntegerField(default=0)

    assignment_average = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0,
    )

    exam_average = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0,
    )

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "student_course_progress"
        unique_together = ("student", "course")

    def __str__(self):
        return f"{self.student.name} - {self.course.name}"


class StudentAssessmentResult(models.Model):

    class AssessmentType(models.TextChoices):
        ASSIGNMENT = "ASSIGNMENT", "Assignment"
        EXAM = "EXAM", "Exam"
        QUIZ = "QUIZ", "Quiz"
        PRACTICAL = "PRACTICAL", "Practical"

    student = models.ForeignKey(
        "students.Student",
        on_delete=models.CASCADE,
        related_name="assessment_results",
    )

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.CASCADE,
        related_name="assessment_results",
    )

    title = models.CharField(max_length=200)

    assessment_type = models.CharField(
        max_length=20,
        choices=AssessmentType.choices,
    )

    score = models.DecimalField(
        max_digits=5,
        decimal_places=2,
    )

    max_score = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=100,
    )

    is_published = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "student_assessment_results"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.student.name} - {self.title}"

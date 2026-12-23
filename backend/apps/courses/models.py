from django.db import models
from backend.apps.students.models import Student


class Course(models.Model):
    title = models.CharField(max_length=150)
    code = models.CharField(max_length=30, unique=True)
    instructor = models.CharField(max_length=150, blank=True)

    students = models.ManyToManyField(
        Student,
        through="StudentCourse",
        related_name="courses",
    )

    status = models.CharField(
        max_length=20,
        default="ACTIVE",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "courses"
        ordering = ["title"]

    def __str__(self):
        return f"{self.title} ({self.code})"


class StudentCourse(models.Model):
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="course_enrollments",
    )

    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name="enrollments",
    )

    progress = models.PositiveIntegerField(default=0)

    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "student_courses"
        unique_together = ("student", "course")

    def __str__(self):
        return f"{self.student.name} - {self.course.title}"
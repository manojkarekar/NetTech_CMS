
from django.db import models
from django.conf import settings


class StudyMaterial(models.Model):

    class MaterialFormat(models.TextChoices):
        PDF = "PDF", "PDF"
        NOTES = "NOTES", "Notes"
        VIDEO = "VIDEO", "Video"
        DOCUMENT = "DOCUMENT", "Document"
        LINK = "LINK", "External Link"

    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.CASCADE,
        related_name="study_materials",
    )

    title = models.CharField(max_length=200)

    description = models.TextField(blank=True)

    material_format = models.CharField(
        max_length=20,
        choices=MaterialFormat.choices,
        default=MaterialFormat.PDF,
    )

    resource_url = models.URLField(
        max_length=1000,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_study_materials",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "study_materials"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.title} - {self.course}"

import uuid
import os

from django.db import models
from django.conf import settings

from backend.apps.students.models import Student


def certificate_upload_path(instance, filename):
    ext = os.path.splitext(filename)[1].lower()
    return f"certificates/{instance.student.id}/{uuid.uuid4().hex}{ext}"


class Certificate(models.Model):

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="certificates",
    )

    title = models.CharField(max_length=200)

    certificate_number = models.CharField(
        max_length=100,
        unique=True,
    )

    certificate_file = models.FileField(
        upload_to=certificate_upload_path,
    )

    issued_date = models.DateField()

    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="uploaded_certificates",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-issued_date"]

    def __str__(self):
        return f"{self.title} - {self.student}"
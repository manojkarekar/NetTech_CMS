from django.conf import settings
from django.db import models
from django.utils import timezone


class Admission(models.Model):
    class Source(models.TextChoices):
        WEBSITE = "Website", "Website"
        WALK_IN = "Walk-in", "Walk-in"
        REFERRAL = "Referral", "Referral"
        SOCIAL_MEDIA = "Social Media", "Social Media"

    class Status(models.TextChoices):
        IN_REVIEW = "In Review", "In Review"
        CONFIRMED = "Confirmed", "Confirmed"
        REJECTED = "Rejected", "Rejected"

    applicant_name = models.CharField(max_length=150)
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=20, blank=True, default="")

    branch = models.ForeignKey(
        "branches.Branch",
        on_delete=models.PROTECT,
        related_name="admissions",
    )
    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.PROTECT,
        related_name="admissions",
    )

    source = models.CharField(
        max_length=32,
        choices=Source.choices,
        default=Source.WEBSITE,
    )
    admission_date = models.DateField(default=timezone.localdate)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.IN_REVIEW,
    )
    notes = models.TextField(blank=True, default="")

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_admissions",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-admission_date", "-id"]

    def __str__(self):
        return f"{self.applicant_name} ({self.course_id})"
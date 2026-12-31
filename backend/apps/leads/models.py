from django.conf import settings
from django.db import models
from django.utils import timezone


class Lead(models.Model):
    class Source(models.TextChoices):
        WEBSITE = "Website", "Website"
        REFERRAL = "Referral", "Referral"
        WALK_IN = "Walk-in", "Walk-in"
        SOCIAL_MEDIA = "Social Media", "Social Media"
        ADVERTISEMENT = "Advertisement", "Advertisement"

    class Status(models.TextChoices):
        NEW = "New", "New"
        FOLLOW_UP = "Follow-up", "Follow-up"
        CONVERTED = "Converted", "Converted"

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, default="")

    branch = models.ForeignKey(
        "branches.Branch",
        on_delete=models.PROTECT,
        related_name="leads",
    )
    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.PROTECT,
        related_name="leads",
    )

    source = models.CharField(
        max_length=32,
        choices=Source.choices,
        default=Source.WEBSITE,
    )
    enquiry_date = models.DateField(default=timezone.localdate)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.NEW,
    )
    notes = models.TextField(blank=True, default="")

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="created_leads",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-enquiry_date", "-id"]

    def __str__(self):
        return f"{self.name} ({self.email})"
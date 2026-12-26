from django.db import models
from django.conf import settings


class HRProfile(models.Model):

    DESIGNATION_CHOICES = [
        ("HR_MANAGER", "HR Manager"),
        ("SENIOR_HR_MANAGER", "Senior HR Manager"),
        ("HR_EXECUTIVE", "HR Executive"),
        ("HR_ASSISTANT", "HR Assistant"),
    ]

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="hr_profile"
    )

    branch = models.ForeignKey(
        "branches.Branch",
        on_delete=models.CASCADE,
        related_name="hr_managers"
    )

    designation = models.CharField(
        max_length=50,
        choices=DESIGNATION_CHOICES,
        default="HR_MANAGER"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - {self.designation}"
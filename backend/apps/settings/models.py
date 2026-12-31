from django.conf import settings
from django.db import models


class OrganizationSetting(models.Model):
    """Singleton-style organization-wide settings (Super Admin managed)."""

    name = models.CharField(max_length=255, default="NETTECH India")
    email = models.EmailField(default="info@nettechindia.com")
    phone = models.CharField(max_length=32, blank=True, default="+91 98765 43210")
    address = models.CharField(
        max_length=500, blank=True, default="Mumbai, Maharashtra, India"
    )
    timezone = models.CharField(max_length=64, default="Asia/Kolkata")
    language = models.CharField(max_length=64, default="English")
    brand_color = models.CharField(max_length=20, default="#2586a3")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Organization Setting"
        verbose_name_plural = "Organization Settings"

    def __str__(self):
        return self.name

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class UserPreference(models.Model):
    """Per-user notification, appearance, regional, and 2FA preferences."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="preferences",
    )
    # General
    language = models.CharField(max_length=64, default="English")
    timezone = models.CharField(max_length=64, default="Asia/Kolkata")

    # Notifications
    email_notifications = models.BooleanField(default=True)
    push_notifications = models.BooleanField(default=True)
    admission_updates = models.BooleanField(default=True)
    employee_updates = models.BooleanField(default=True)
    payment_updates = models.BooleanField(default=True)
    security_alerts = models.BooleanField(default=True)
    weekly_reports = models.BooleanField(default=False)

    # Appearance
    dark_mode = models.BooleanField(default=False)
    brand_color = models.CharField(max_length=20, default="#2586a3")

    # Security
    two_factor_enabled = models.BooleanField(default=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Preferences for {self.user}"
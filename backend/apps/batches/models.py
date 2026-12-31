from django.conf import settings
from django.db import models
from django.db.models import Max


class Batch(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    code = models.CharField(max_length=32, unique=True, blank=True)
    name = models.CharField(max_length=150)

    course = models.ForeignKey(
        "courses.Course",
        on_delete=models.CASCADE,
        related_name="batches",
    )
    branch = models.ForeignKey(
        "branches.Branch",
        on_delete=models.CASCADE,
        related_name="batches",
    )
    trainer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="trained_batches",
    )

    class_days = models.JSONField(default=list)
    start_time = models.TimeField()
    end_time = models.TimeField()
    capacity = models.PositiveIntegerField(default=30)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-id"]

    def save(self, *args, **kwargs):
        if not self.code:
            last_code = (
                Batch.objects.filter(code__startswith="BCH-")
                .aggregate(max_code=Max("code"))["max_code"]
            )
            next_num = 101
            if last_code:
                try:
                    next_num = int(last_code.split("-")[1]) + 1
                except (IndexError, ValueError):
                    next_num = 101
            self.code = f"BCH-{next_num}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.code} - {self.name}"
from django.db import models
from django.db.models import Max


class Course(models.Model):
    CATEGORY_CHOICES = [
        ("Technology", "Technology"),
        ("Professional", "Professional"),
        ("Design", "Design"),
        ("Business", "Business"),
    ]

    STATUS_CHOICES = [
        ("Active", "Active"),
        ("Inactive", "Inactive"),
    ]

    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20, unique=True, blank=True, editable=False)
    duration = models.CharField(max_length=50)
    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES,
        default="Technology",
    )
    fee = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Active",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-id"]

    def save(self, *args, **kwargs):
        if not self.code:
            last_code = (
                Course.objects.filter(code__startswith="CRS-")
                .aggregate(max_code=Max("code"))["max_code"]
            )
            if last_code:
                try:
                    next_num = int(last_code.split("-")[1]) + 1
                except (IndexError, ValueError):
                    next_num = 101
            else:
                next_num = 101
            self.code = f"CRS-{next_num}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.code} - {self.name}"
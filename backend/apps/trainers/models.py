import re
from django.conf import settings
from django.db import IntegrityError, models, transaction

from backend.apps.branches.models import Branch


class Trainer(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "ACTIVE", "Active"
        INACTIVE = "INACTIVE", "Inactive"

    trainer_code = models.CharField(
        max_length=30,
        unique=True,
        blank=True,
        db_index=True,
    )
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="trainer_profile",
        null=True,
        blank=True,
    )
    name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    branch = models.ForeignKey(
        Branch,
        on_delete=models.PROTECT,
        related_name="trainers",
    )
    specialization = models.CharField(max_length=120)
    teaching_skills = models.JSONField(default=list, blank=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "trainers"
        ordering = ["-created_at"]

    def _build_trainer_code(self) -> str:
        branch_slug = re.sub(r"[^A-Z0-9]", "", (self.branch.name or "").upper())[:3]
        prefix = f"TRN-{branch_slug}-" if branch_slug else "TRN-"

        last_code = (
            Trainer.objects.filter(trainer_code__startswith=prefix)
            .order_by("-id")
            .values_list("trainer_code", flat=True)
            .first()
        )

        next_num = 1
        if last_code:
            match = re.search(r"(\d+)$", last_code)
            if match:
                next_num = int(match.group(1)) + 1

        return f"{prefix}{next_num:04d}"

    def save(self, *args, **kwargs):
        if self.trainer_code:
            super().save(*args, **kwargs)
            return

        for _ in range(5):
            self.trainer_code = self._build_trainer_code()
            try:
                with transaction.atomic():
                    super().save(*args, **kwargs)
                return
            except IntegrityError:
                self.trainer_code = ""

        raise IntegrityError("Could not generate a unique trainer_code.")

    def __str__(self):
        return f"{self.trainer_code or self.id} - {self.name}"
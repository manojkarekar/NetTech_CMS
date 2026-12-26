from rest_framework import serializers

from backend.apps.batches.models import Batch
from backend.apps.accounts.models import User
from backend.apps.branches.models import Branch


class BatchSerializer(serializers.ModelSerializer):

    trainer_name = serializers.CharField(
        source="trainer.full_name",
        read_only=True,
    )

    trainer_email = serializers.EmailField(
        source="trainer.email",
        read_only=True,
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True,
    )

    student_count = serializers.SerializerMethodField()

    class Meta:
        model = Batch

        fields = [
            "id",
            "code",
            "name",
            "course",
            "branch",
            "branch_name",
            "trainer",
            "trainer_name",
            "trainer_email",
            "students",
            "student_count",
            "class_days",
            "start_time",
            "end_time",
            "capacity",
            "status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "code",
            "created_at",
            "updated_at",
        ]

    def get_student_count(self, obj):
        return obj.students.count()

    def validate(self, attrs):

        branch = attrs.get(
            "branch",
            getattr(self.instance, "branch", None),
        )

        trainer = attrs.get(
            "trainer",
            getattr(self.instance, "trainer", None),
        )

        start_time = attrs.get(
            "start_time",
            getattr(self.instance, "start_time", None),
        )

        end_time = attrs.get(
            "end_time",
            getattr(self.instance, "end_time", None),
        )

        capacity = attrs.get(
            "capacity",
            getattr(self.instance, "capacity", 30),
        )

        if start_time and end_time:
            if start_time >= end_time:
                raise serializers.ValidationError({
                    "end_time": "End time must be after start time."
                })

        if capacity < 1:
            raise serializers.ValidationError({
                "capacity": "Capacity must be at least 1."
            })

        if branch and trainer:
            if not User.objects.filter(
                id=trainer.id,
                branch_roles__branch=branch,
                branch_roles__is_active=True,
            ).exists():
                raise serializers.ValidationError({
                    "trainer": (
                        "Trainer is not assigned to this branch."
                    )
                })

        days = attrs.get(
            "class_days",
            getattr(self.instance, "class_days", []),
        )

        valid_days = [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
        ]

        if not days:
            raise serializers.ValidationError({
                "class_days": "Select at least one class day."
            })

        if any(day not in valid_days for day in days):
            raise serializers.ValidationError({
                "class_days": "Invalid class day."
            })

        return attrs
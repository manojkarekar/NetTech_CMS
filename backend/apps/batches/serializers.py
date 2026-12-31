from django.apps import apps
from django.contrib.auth import get_user_model
from django.utils.crypto import get_random_string
from rest_framework import serializers

from backend.apps.branches.models import Branch
from backend.apps.courses.models import Course

from .models import Batch

User = get_user_model()


class BatchSerializer(serializers.ModelSerializer):
    course_code = serializers.CharField(write_only=True, required=False)
    course_code_display = serializers.CharField(source="course.code", read_only=True)
    course_name = serializers.CharField(source="course.name", read_only=True)
    branch_code = serializers.CharField(write_only=True, required=False)
    branch_code_display = serializers.CharField(source="branch.code", read_only=True)
    branch_name = serializers.CharField(source="branch.name", read_only=True)
    trainer_id = serializers.CharField(write_only=True, required=False, allow_blank=True)
    trainer_id_display = serializers.SerializerMethodField()
    trainer_name = serializers.SerializerMethodField()
    student_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model = Batch
        fields = [
            "id",
            "code",
            "name",
            "course",
            "course_code",
            "course_code_display",
            "course_name",
            "branch",
            "branch_code",
            "branch_code_display",
            "branch_name",
            "trainer",
            "trainer_id",
            "trainer_id_display",
            "trainer_name",
            "class_days",
            "start_time",
            "end_time",
            "capacity",
            "status",
            "student_count",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "code",
            "course",
            "branch",
            "trainer",
            "created_at",
            "updated_at",
        ]

    def _get_trainer_profile(self, user):
        if not user:
            return None
        Trainer = apps.get_model("trainers", "Trainer")
        return Trainer.objects.filter(user=user).first()

    def get_trainer_id_display(self, obj):
        if not obj.trainer:
            return None
        trainer = self._get_trainer_profile(obj.trainer)
        if trainer and trainer.trainer_code:
            return trainer.trainer_code
        return getattr(obj.trainer, "employee_code", None) or obj.trainer.id

    def get_trainer_name(self, obj):
        if not obj.trainer:
            return None
        trainer = self._get_trainer_profile(obj.trainer)
        if trainer and trainer.name:
            return trainer.name
        return (
            getattr(obj.trainer, "full_name", None)
            or obj.trainer.get_full_name()
            or obj.trainer.email
        )

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["course_code"] = data.pop("course_code_display", None)
        data["branch_code"] = data.pop("branch_code_display", None)
        data["trainer_id"] = data.pop("trainer_id_display", None)
        return data

    def _resolve_course(self, course_code):
        code = (course_code or "").strip()
        if not code:
            raise serializers.ValidationError({"course_code": "Course code is required."})
        course = Course.objects.filter(code__iexact=code).first()
        if not course:
            raise serializers.ValidationError(
                {"course_code": f"No course found with code '{code}'."}
            )
        return course

    def _resolve_branch(self, branch_code):
        code = (branch_code or "").strip()
        if not code:
            raise serializers.ValidationError({"branch_code": "Branch code is required."})
        branch = Branch.objects.filter(code__iexact=code).first()
        if not branch:
            raise serializers.ValidationError(
                {"branch_code": f"No branch found with code '{code}'."}
            )
        return branch

    def _resolve_trainer(self, trainer_id):
        raw = str(trainer_id or "").strip()
        if not raw:
            return None

        Trainer = apps.get_model("trainers", "Trainer")
        trainer = (
            Trainer.objects.filter(trainer_code__iexact=raw)
            .select_related("user")
            .first()
        )

        if not trainer and raw.isdigit():
            trainer = (
                Trainer.objects.filter(pk=int(raw))
                .select_related("user")
                .first()
            )

        if trainer:
            if trainer.user:
                return trainer.user

            email = (trainer.email or "").strip().lower()
            if not email:
                raise serializers.ValidationError(
                    {"trainer_id": f"Trainer '{raw}' has no email to link a user account."}
                )

            user = User.objects.filter(email__iexact=email).first()
            if not user:
                create_kwargs = {"email": email}
                if hasattr(User, "username"):
                    create_kwargs["username"] = email
                user = User.objects.create_user(
                    password=get_random_string(20),
                    **create_kwargs,
                )

            trainer.user = user
            trainer.save(update_fields=["user"])
            return user

        for field_name in ("employee_code", "trainer_code", "staff_code", "email"):
            if hasattr(User, field_name):
                user = User.objects.filter(**{f"{field_name}__iexact": raw}).first()
                if user:
                    return user

        if raw.isdigit():
            user = User.objects.filter(pk=int(raw)).first()
            if user:
                return user

        raise serializers.ValidationError(
            {"trainer_id": f"No trainer found with ID '{raw}'."}
        )

    def validate(self, attrs):
        start_time = attrs.get("start_time", getattr(self.instance, "start_time", None))
        end_time = attrs.get("end_time", getattr(self.instance, "end_time", None))
        if start_time and end_time and start_time >= end_time:
            raise serializers.ValidationError(
                {"end_time": "End time must be after start time."}
            )
        return attrs

    def create(self, validated_data):
        course_code = validated_data.pop("course_code", "")
        branch_code = validated_data.pop("branch_code", "")
        trainer_id = validated_data.pop("trainer_id", "")

        validated_data["course"] = self._resolve_course(course_code)
        validated_data["branch"] = self._resolve_branch(branch_code)
        validated_data["trainer"] = self._resolve_trainer(trainer_id)
        return Batch.objects.create(**validated_data)

    def update(self, instance, validated_data):
        if "course_code" in validated_data:
            instance.course = self._resolve_course(validated_data.pop("course_code"))
        if "branch_code" in validated_data:
            instance.branch = self._resolve_branch(validated_data.pop("branch_code"))
        if "trainer_id" in validated_data:
            instance.trainer = self._resolve_trainer(validated_data.pop("trainer_id"))

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance
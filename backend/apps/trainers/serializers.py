from django.contrib.auth import get_user_model
from django.db import transaction
from rest_framework import serializers

from backend.apps.accounts.models import Role
from backend.apps.accounts.services import provision_user_with_role
from backend.apps.branches.models import Branch
from .models import Trainer

User = get_user_model()


class TrainerSerializer(serializers.ModelSerializer):
    branch_name = serializers.CharField(source="branch.name", read_only=True)
    branch_id = serializers.PrimaryKeyRelatedField(
        source="branch",
        queryset=Branch.objects.all(),
        write_only=True,
    )
    # Optional write-only password for provisioning a linked User account
    password = serializers.CharField(write_only=True, required=False, allow_blank=False)

    class Meta:
        model = Trainer
        fields = [
            "id",
            "trainer_code",
            "user",
            "name",
            "email",
            "password",
            "branch",
            "branch_id",
            "branch_name",
            "specialization",
            "teaching_skills",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "trainer_code",
            "branch",
            "created_at",
            "updated_at",
        ]

    def validate_teaching_skills(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError("teaching_skills must be a list of strings.")
        return [str(skill).strip() for skill in value if str(skill).strip()]

    @transaction.atomic
    def create(self, validated_data):
        password = validated_data.pop("password", None)
        user = validated_data.get("user")
        email = validated_data["email"].strip().lower()
        validated_data["email"] = email

        if user is None:
            user, _assignment, _pwd, _is_new = provision_user_with_role(
                email=email,
                full_name=validated_data.get("name", ""),
                role_code=Role.Code.TRAINER,
                branch=validated_data["branch"],
                password=password,
                send_email=True,
            )
            validated_data["user"] = user

        return super().create(validated_data)
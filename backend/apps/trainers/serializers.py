from django.contrib.auth import get_user_model
from django.db import transaction
from rest_framework import serializers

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
            user = User.objects.filter(email__iexact=email).first()
            if user is None:
                create_kwargs = {"email": email, "is_active": True}
                if any(f.name == "username" for f in User._meta.fields):
                    create_kwargs["username"] = email
                user = User(**create_kwargs)
                if password:
                    user.set_password(password)
                else:
                    user.set_unusable_password()
                user.save()
            elif password:
                user.set_password(password)
                user.save(update_fields=["password"])

            # Assign Trainer role if your User model has a `role` field
            if hasattr(user, "role") and not user.role:
                user.role = "TRAINER"  # match your User.Role enum/choice value
                user.save(update_fields=["role"])

            validated_data["user"] = user

        return super().create(validated_data)
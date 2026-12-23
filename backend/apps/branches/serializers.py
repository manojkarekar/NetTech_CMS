
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers

from backend.apps.branches.models import Branch
from backend.apps.accounts.models import Role, UserBranchRole

User = get_user_model()


class BranchSerializer(serializers.ModelSerializer):
    manager_name = serializers.CharField(
        write_only=True,
        required=False,
    )
    manager_email = serializers.EmailField(
        write_only=True,
        required=False,
    )
    manager_password = serializers.CharField(
        write_only=True,
        required=False,
        trim_whitespace=False,
    )

    manager = serializers.SerializerMethodField()

    class Meta:
        model = Branch
        fields = [
            "id",
            "code",
            "name",
            "address",
            "phone",
            "status",
            "manager",
            "manager_name",
            "manager_email",
            "manager_password",
        ]

    def get_manager(self, obj):
        assignment = (
            UserBranchRole.objects
            .filter(
                branch=obj,
                role__code=Role.Code.BRANCH_MANAGER,
                is_active=True,
            )
            .select_related("user")
            .first()
        )

        if not assignment:
            return None

        return {
            "id": assignment.user.id,
            "name": assignment.user.full_name,
            "email": assignment.user.email,
        }

    def validate(self, attrs):
        manager_name = attrs.get("manager_name")
        manager_email = attrs.get("manager_email")
        manager_password = attrs.get("manager_password")

        if self.instance is None:
            if not manager_name or not manager_email or not manager_password:
                raise serializers.ValidationError({
                    "manager": (
                        "Manager name, email and password "
                        "are required when creating a branch."
                    )
                })

            if User.objects.filter(email__iexact=manager_email).exists():
                raise serializers.ValidationError({
                    "manager_email": "This email already has an account."
                })

            validate_password(manager_password)

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        manager_name = validated_data.pop("manager_name")
        manager_email = validated_data.pop("manager_email")
        manager_password = validated_data.pop("manager_password")

        branch = Branch.objects.create(**validated_data)

        manager = User.objects.create_user(
            email=manager_email,
            password=manager_password,
            full_name=manager_name,
            is_active=True,
        )

        role, _ = Role.objects.get_or_create(
            code=Role.Code.BRANCH_MANAGER,
            defaults={
                "name": "Branch Manager",
                "description": "Manages an assigned institute branch.",
                "is_active": True,
            },
        )

        UserBranchRole.objects.create(
            user=manager,
            branch=branch,
            role=role,
            is_active=True,
        )

        return branch

    def update(self, instance, validated_data):
        validated_data.pop("manager_name", None)
        validated_data.pop("manager_email", None)
        validated_data.pop("manager_password", None)

        for field, value in validated_data.items():
            setattr(instance, field, value)

        instance.save()
        return instance

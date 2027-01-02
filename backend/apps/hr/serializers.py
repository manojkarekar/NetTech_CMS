from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers

from backend.apps.accounts.models import Role, UserBranchRole
from backend.apps.accounts.services import send_welcome_email
from backend.apps.branches.models import Branch
from .models import HRProfile

User = get_user_model()


class HRCreateSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(write_only=True, required=True, max_length=150)
    email = serializers.EmailField(write_only=True, required=True)
    password = serializers.CharField(
        write_only=True,
        min_length=8,
        trim_whitespace=False,
        style={"input_type": "password"},
    )
    confirm_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        style={"input_type": "password"},
    )
    branch = serializers.PrimaryKeyRelatedField(
        queryset=Branch.objects.filter(status=Branch.Status.ACTIVE)
    )
    designation = serializers.ChoiceField(choices=HRProfile.DESIGNATION_CHOICES)

    class Meta:
        model = HRProfile
        fields = [
            "id",
            "employee_name",
            "email",
            "password",
            "confirm_password",
            "branch",
            "designation",
        ]
        read_only_fields = ["id"]

    def validate_email(self, value):
        email = value.strip().lower()
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError("This email already exists.")
        return email

    def validate(self, attrs):
        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {"confirm_password": "Passwords do not match."}
            )
        validate_password(attrs["password"])
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        employee_name = validated_data.pop("employee_name").strip()
        email = validated_data.pop("email")
        password = validated_data.pop("password")
        validated_data.pop("confirm_password")

        branch = validated_data["branch"]
        role, _ = Role.objects.get_or_create(
            code=Role.Code.HR,
            defaults={"name": "HR", "is_active": True},
        )

        user = User.objects.create_user(
            email=email,
            password=password,
            full_name=employee_name,
        )

        UserBranchRole.objects.create(
            user=user,
            role=role,
            branch=branch,
            is_active=True,
        )

        profile = HRProfile.objects.create(user=user, **validated_data)

        transaction.on_commit(
            lambda: send_welcome_email(
                user=user,
                role=role,
                branch=branch,
                default_password=password,
            )
        )

        return profile

    def to_representation(self, instance):
        return {
            "id": instance.id,
            "employee_name": instance.user.full_name,
            "email": instance.user.email,
            "branch": instance.branch_id,
            "branch_name": instance.branch.name if instance.branch else None,
            "designation": instance.designation,
            "role_code": Role.Code.HR,
            "message": "HR account created successfully.",
        }


class HRListSerializer(serializers.ModelSerializer):
    employee_name = serializers.CharField(source="user.full_name", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)
    branch_name = serializers.CharField(source="branch.name", read_only=True)
    designation = serializers.CharField(source="get_designation_display", read_only=True)
    role_code = serializers.SerializerMethodField()

    class Meta:
        model = HRProfile
        fields = [
            "id",
            "employee_name",
            "email",
            "branch",
            "branch_name",
            "designation",
            "role_code",
        ]

    def get_role_code(self, obj):
        return Role.Code.HR
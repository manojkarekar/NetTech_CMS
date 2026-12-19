from django.contrib.auth import get_user_model
from django.contrib.auth.models import update_last_login
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.db.models import Q
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode
from rest_framework import serializers
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from backend.apps.accounts.models import Role
from backend.apps.accounts.services import (
    get_active_branch_roles,
    provision_user_with_role,
    send_forgot_password_email,
)
from backend.apps.branches.models import Branch

User = get_user_model()


class UserBranchRoleSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    role_code = serializers.CharField(source="role.code", read_only=True)
    role_name = serializers.CharField(source="role.name", read_only=True)
    branch_id = serializers.IntegerField(source="branch.id", read_only=True, allow_null=True)
    branch_code = serializers.CharField(source="branch.code", read_only=True, allow_null=True)
    branch_name = serializers.CharField(source="branch.name", read_only=True, allow_null=True)
    active_from = serializers.DateField(read_only=True, allow_null=True)
    active_to = serializers.DateField(read_only=True, allow_null=True)


class UserMeSerializer(serializers.ModelSerializer):
    roles = serializers.SerializerMethodField()
    branches = serializers.SerializerMethodField()
    permissions = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "username",
            "full_name",
            "phone",
            "is_active",
            "is_superuser",
            "roles",
            "branches",
            "permissions",
        ]
        read_only_fields = fields

    def _get_assignments(self, obj):
        if not hasattr(self, "_cached_assignments"):
            self._cached_assignments = {}
        if obj.pk not in self._cached_assignments:
            self._cached_assignments[obj.pk] = list(get_active_branch_roles(obj))
        return self._cached_assignments[obj.pk]

    def get_roles(self, obj):
        assignments = self._get_assignments(obj)
        return UserBranchRoleSerializer(assignments, many=True).data

    def get_branches(self, obj):
        assignments = self._get_assignments(obj)
        seen = set()
        branches = []
        for assignment in assignments:
            if assignment.branch and assignment.branch.id not in seen:
                seen.add(assignment.branch.id)
                branches.append(
                    {
                        "id": assignment.branch.id,
                        "code": assignment.branch.code,
                        "name": assignment.branch.name,
                    }
                )
        return branches

    def get_permissions(self, obj):
        assignments = self._get_assignments(obj)
        codenames = set()
        for assignment in assignments:
            for perm in assignment.role.permissions.all():
                codenames.add(perm.codename)
        return sorted(codenames)


class LoginSerializer(serializers.Serializer):
    email = serializers.CharField(required=False, allow_blank=True)
    username = serializers.CharField(required=False, allow_blank=True)
    password = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate(self, attrs):
        identifier = (attrs.get("email") or attrs.get("username") or "").strip()
        password = attrs.get("password")

        if not identifier:
            raise serializers.ValidationError({"detail": "Email or username is required."})

        user = User.objects.filter(
            Q(email__iexact=identifier) | Q(username__iexact=identifier)
        ).first()

        if user is None or not user.check_password(password):
            raise serializers.ValidationError({"detail": "Invalid credentials."})

        if not user.is_active:
            raise serializers.ValidationError({"detail": "User account is inactive."})

        refresh = RefreshToken.for_user(user)
        update_last_login(None, user)

        return {
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": UserMeSerializer(user).data,
        }


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()

    def validate(self, attrs):
        self.token = attrs["refresh"]
        return attrs

    def save(self, **kwargs):
        try:
            RefreshToken(self.token).blacklist()
        except TokenError as exc:
            raise serializers.ValidationError({"refresh": "Invalid or expired refresh token."}) from exc


class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def save(self, **kwargs):
        email = self.validated_data["email"].strip()
        user = User.objects.filter(email__iexact=email, is_active=True).first()
        if not user:
            return
        send_forgot_password_email(user)


class ResetPasswordSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()
    new_password = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate(self, attrs):
        try:
            user_id = force_str(urlsafe_base64_decode(attrs["uid"]))
            user = User.objects.filter(pk=user_id, is_active=True).first()
        except (TypeError, ValueError, OverflowError):
            user = None

        if not user or not default_token_generator.check_token(user, attrs["token"]):
            raise serializers.ValidationError({"detail": "Invalid or expired password reset link."})

        validate_password(attrs["new_password"], user=user)
        attrs["user"] = user
        return attrs

    def save(self, **kwargs):
        user = self.validated_data["user"]
        user.set_password(self.validated_data["new_password"])
        user.save(update_fields=["password"])
        return user


class ProvisionUserSerializer(serializers.Serializer):
    email = serializers.EmailField()
    full_name = serializers.CharField(max_length=150, required=False, allow_blank=True, default="")
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True, default="")
    role_code = serializers.ChoiceField(choices=Role.Code.choices)
    branch_id = serializers.IntegerField(required=False, allow_null=True)
    password = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        trim_whitespace=False,
    )

    def validate(self, attrs):
        role_code = attrs["role_code"]
        branch_id = attrs.get("branch_id")

        if role_code != Role.Code.SUPER_ADMIN and not branch_id:
            raise serializers.ValidationError(
                {"branch_id": "A branch is required for this role."}
            )

        branch = None
        if branch_id is not None:
            branch = Branch.objects.filter(pk=branch_id).first()
            if not branch:
                raise serializers.ValidationError({"branch_id": "Branch not found."})

        attrs["branch"] = branch
        return attrs

    def create(self, validated_data):
        user, assignment, default_password, is_new_user = provision_user_with_role(
            email=validated_data["email"],
            full_name=validated_data.get("full_name", ""),
            phone=validated_data.get("phone", ""),
            role_code=validated_data["role_code"],
            branch=validated_data.get("branch"),
            password=validated_data.get("password") or None,
            send_email=True,
        )
        return {
            "user": UserMeSerializer(user).data,
            "assigned_role": assignment.role.code,
            "branch_id": assignment.branch_id,
            "is_new_user": is_new_user,
            "default_password_sent": bool(default_password),
        }

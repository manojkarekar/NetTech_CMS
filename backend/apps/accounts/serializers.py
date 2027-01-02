from django.conf import settings
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.models import update_last_login
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.db.models import Q
from django.db import transaction
from django.utils.encoding import force_bytes, force_str
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode

from rest_framework import serializers
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from backend.apps.accounts.models import Role
from backend.apps.accounts.services import get_active_branch_roles
from backend.apps.branches.models import Branch
from backend.apps.hr.models import HRProfile
from backend.apps.students.models import Student

User = get_user_model()


# =========================================================
# USER BRANCH ROLE SERIALIZER
# =========================================================

class UserBranchRoleSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    role_code = serializers.CharField(source="role.code", read_only=True)
    role_name = serializers.CharField(source="role.name", read_only=True)
    branch_id = serializers.IntegerField(source="branch.id", read_only=True, allow_null=True)
    branch_code = serializers.CharField(source="branch.code", read_only=True, allow_null=True)
    branch_name = serializers.CharField(source="branch.name", read_only=True, allow_null=True)
    active_from = serializers.DateField(read_only=True, allow_null=True)
    active_to = serializers.DateField(read_only=True, allow_null=True)


# =========================================================
# USER ME SERIALIZER
# =========================================================

class UserMeSerializer(serializers.ModelSerializer):
    roles = serializers.SerializerMethodField()
    branches = serializers.SerializerMethodField()
    permissions = serializers.SerializerMethodField()
    student_profile = serializers.SerializerMethodField()
    hr_profile = serializers.SerializerMethodField()
    is_superadmin = serializers.SerializerMethodField()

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
            "is_superadmin",
            "roles",
            "branches",
            "permissions",
            "student_profile",
            "hr_profile",
        ]
        read_only_fields = fields

    def _get_assignments(self, obj):
        if not hasattr(self, "_cached_assignments"):
            self._cached_assignments = {}

        if obj.pk not in self._cached_assignments:
            self._cached_assignments[obj.pk] = list(get_active_branch_roles(obj))

        return self._cached_assignments[obj.pk]

    def get_is_superadmin(self, obj):
        if obj.is_superuser:
            return True
        super_code = getattr(Role.Code, "SUPER_ADMIN", "SUPER_ADMIN")
        return any(
            getattr(assignment.role, "code", None) == super_code
            for assignment in self._get_assignments(obj)
        )

    def get_roles(self, obj):
        return UserBranchRoleSerializer(self._get_assignments(obj), many=True).data

    def get_branches(self, obj):
        assignments = self._get_assignments(obj)
        seen = set()
        branches = []

        for assignment in assignments:
            if assignment.branch and assignment.branch.id not in seen:
                seen.add(assignment.branch.id)
                branches.append({
                    "id": assignment.branch.id,
                    "code": assignment.branch.code,
                    "name": assignment.branch.name,
                })

        return branches

    def get_permissions(self, obj):
        assignments = self._get_assignments(obj)
        codenames = set()

        for assignment in assignments:
            for perm in assignment.role.permissions.all():
                codenames.add(perm.codename)

        return sorted(codenames)

    def get_student_profile(self, obj):
        student = (
            Student.objects.select_related("branch")
            .filter(email__iexact=obj.email)
            .first()
        )
        if not student:
            return None

        return {
            "id": student.id,
            "name": student.name,
            "email": student.email,
            "phone": student.phone,
            "student_class": student.student_class,
            "section": student.section,
            "branch_id": student.branch_id,
            "branch_name": student.branch.name if student.branch else None,
            "percentage": student.percentage,
            "status": student.status,
        }

    def get_hr_profile(self, obj):
        hr_profile = (
            HRProfile.objects.select_related("branch")
            .filter(user=obj)
            .first()
        )
        if not hr_profile:
            return None

        return {
            "id": hr_profile.id,
            "branch_id": hr_profile.branch_id,
            "branch_name": hr_profile.branch.name if hr_profile.branch else None,
            "designation": hr_profile.designation,
            "designation_display": hr_profile.get_designation_display(),
        }


# =========================================================
# LOGIN SERIALIZER
# =========================================================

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

        if not user or not user.check_password(password):
            raise serializers.ValidationError({"detail": "Invalid credentials."})

        if not user.is_active:
            raise serializers.ValidationError({"detail": "User account is inactive."})

        refresh = RefreshToken.for_user(user)
        update_last_login(None, user)

        return {
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": UserMeSerializer(user, context=self.context).data,
        }


# =========================================================
# LOGOUT SERIALIZER
# =========================================================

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


# =========================================================
# FORGOT PASSWORD SERIALIZER
# =========================================================

class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def save(self, **kwargs):
        email = self.validated_data["email"].strip()
        user = User.objects.filter(email__iexact=email, is_active=True).first()
        if not user:
            return

        uid = urlsafe_base64_encode(force_bytes(user.pk))
        token = default_token_generator.make_token(user)
        frontend_url = getattr(settings, "FRONTEND_URL", "http://localhost:5173").rstrip("/")
        reset_link = f"{frontend_url}/reset-password?uid={uid}&token={token}"

        send_mail(
            subject="Nettech India CMS - Password Reset Request",
            message=(
                f"Hello {user.full_name or user.email},\n\n"
                "We received a request to reset your Nettech India CMS password.\n"
                "Click the link below to set a new password:\n\n"
                f"{reset_link}\n\n"
                "If you did not request this, you can safely ignore this email."
            ),
            from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "noreply@nettechindia.in"),
            recipient_list=[user.email],
            fail_silently=False,
        )


# =========================================================
# RESET PASSWORD SERIALIZER
# =========================================================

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


# =========================================================
# HR LOGIN SERIALIZER (OPTIONAL AUTH ENDPOINT)
# =========================================================

class HRLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate(self, attrs):
        email = attrs["email"].strip()
        password = attrs["password"]

        user = authenticate(
            request=self.context.get("request"),
            username=email,
            password=password,
        ) or User.objects.filter(email__iexact=email).first()

        if not user or not user.check_password(password):
            raise serializers.ValidationError({"detail": "Invalid email or password."})

        if not user.is_active:
            raise serializers.ValidationError({"detail": "Account is inactive."})

        refresh = RefreshToken.for_user(user)
        update_last_login(None, user)

        return {
            "user": UserMeSerializer(user, context=self.context).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        }
        
class ProvisionUserSerializer(serializers.Serializer):
    email = serializers.EmailField()
    full_name = serializers.CharField(max_length=255)
    phone = serializers.CharField(max_length=30, required=False, allow_blank=True)
    role_code = serializers.ChoiceField(choices=Role.Code.choices)
    branch = serializers.PrimaryKeyRelatedField(
        queryset=Branch.objects.all(),
        required=False,
        allow_null=True,
    )

    def validate_email(self, value):
        email = value.strip().lower()
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return email

    def validate(self, attrs):
        role_code = attrs["role_code"]
        branch = attrs.get("branch")
        if role_code != Role.Code.SUPER_ADMIN and branch is None:
            raise serializers.ValidationError({"branch": "Branch is required for this role."})
        return attrs

    @transaction.atomic
    def save(self, **kwargs):
        data = self.validated_data
        role = Role.objects.get(code=data["role_code"])
        temp_password = secrets.token_urlsafe(12)

        base_username = data["email"].split("@")[0]
        username = base_username
        suffix = 1
        while User.objects.filter(username__iexact=username).exists():
            username = f"{base_username}{suffix}"
            suffix += 1

        user = User.objects.create_user(
            username=username,
            email=data["email"],
            password=temp_password,
            full_name=data["full_name"].strip(),
            phone=data.get("phone", "").strip(),
            is_active=True,
        )

        UserBranchRole.objects.create(
            user=user,
            role=role,
            branch=data.get("branch"),
            is_active=True,
        )

        send_mail(
            subject="Nettech India CMS - Account Provisioned",
            message=(
                f"Hello {user.full_name},\n\n"
                f"Your account has been created with role: {role.name}.\n"
                f"Temporary password: {temp_password}\n"
                "Please sign in and reset your password."
            ),
            from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "noreply@nettechindia.in"),
            recipient_list=[user.email],
            fail_silently=True,
        )

        return {
            "user": UserMeSerializer(user, context=self.context).data,
            "role_code": role.code,
            "branch_id": data["branch"].id if data.get("branch") else None,
        }
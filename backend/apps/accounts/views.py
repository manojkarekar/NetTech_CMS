from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenRefreshView

from backend.apps.accounts.models import Role
from backend.apps.accounts.permissions import HasRole
from backend.apps.accounts.serializers import (
    ForgotPasswordSerializer,
    LoginSerializer,
    LogoutSerializer,
    ProvisionUserSerializer,
    ResetPasswordSerializer,
    UserMeSerializer,
    ProvisionUserSerializer,
)
from backend.apps.accounts.services import get_active_branch_roles

User = get_user_model()


class LoginView(APIView):
    """Authenticate a user with email/username and password and return JWT tokens."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.validated_data, status=status.HTTP_200_OK)


class RefreshView(TokenRefreshView):
    """Issue a new access token from a valid refresh token."""

    permission_classes = [AllowAny]


class LogoutView(APIView):
    """Blacklist the provided refresh token to log the user out."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"detail": "Successfully logged out."}, status=status.HTTP_200_OK)


class MeView(APIView):
    """Return the authenticated user's profile, active branch-roles, and permissions."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserMeSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)


class ForgotPasswordView(APIView):
    """Send a password reset email link for any active user role."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "If an account with that email exists, a password reset link has been sent."},
            status=status.HTTP_200_OK,
        )


class ResetPasswordView(APIView):
    """Reset a user's password using the uid and token from the email link."""

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "Password has been reset successfully."},
            status=status.HTTP_200_OK,
        )


class UserProvisionView(APIView):
    """List users or provision a new user with a role, branch, and welcome email."""

    permission_classes = [IsAuthenticated, HasRole]
    allowed_roles = {Role.Code.SUPER_ADMIN, Role.Code.BRANCH_MANAGER, Role.Code.HR}

    def get(self, request):
        qs = User.objects.prefetch_related(
            "user_branch_roles__branch",
            "user_branch_roles__role__permissions",
        ).order_by("-created_at")

        if not request.user.is_superuser:
            active_roles = get_active_branch_roles(request.user)
            is_global_admin = active_roles.filter(
                role__code=Role.Code.SUPER_ADMIN, branch__isnull=True
            ).exists()
            if not is_global_admin:
                branch_ids = active_roles.filter(branch__isnull=False).values_list(
                    "branch_id", flat=True
                )
                qs = qs.filter(user_branch_roles__branch_id__in=branch_ids).distinct()

        return Response(UserMeSerializer(qs, many=True).data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = ProvisionUserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        if not request.user.is_superuser:
            active_roles = get_active_branch_roles(request.user)
            is_global_admin = active_roles.filter(
                role__code=Role.Code.SUPER_ADMIN, branch__isnull=True
            ).exists()
            if not is_global_admin:
                if serializer.validated_data["role_code"] == Role.Code.SUPER_ADMIN:
                    return Response(
                        {"detail": "Only Super Admin can assign the Super Admin role."},
                        status=status.HTTP_403_FORBIDDEN,
                    )
                branch = serializer.validated_data.get("branch")
                allowed_branch_ids = set(
                    active_roles.filter(branch__isnull=False).values_list(
                        "branch_id", flat=True
                    )
                )
                if not branch or branch.id not in allowed_branch_ids:
                    return Response(
                        {"detail": "You can only provision users for your assigned branch."},
                        status=status.HTTP_403_FORBIDDEN,
                    )

        result = serializer.save()
        return Response(result, status=status.HTTP_201_CREATED)
    
    

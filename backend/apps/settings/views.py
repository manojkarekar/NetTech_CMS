from rest_framework import status
from rest_framework.permissions import BasePermission, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.accounts.models import UserBranchRole
from backend.apps.settings.models import OrganizationSetting, UserPreference
from backend.apps.settings.serializers import (
    ChangePasswordSerializer,
    OrganizationSettingSerializer,
    ProfileUpdateSerializer,
    UserPreferenceSerializer,
)

SUPER_ADMIN_CODES = {
    "SUPER_ADMIN",
    "SUPERADMIN",
    "SUPER_ADMINISTRATOR",
    "SUPER ADMINISTRATOR",
}


def is_super_admin(user):
    if not user or not user.is_authenticated:
        return False
    if user.is_superuser:
        return True
    codes = UserBranchRole.objects.filter(
        user=user,
        is_active=True,
        role__is_active=True,
    ).values_list("role__code", flat=True)
    return any(
        str(c or "").strip().upper().replace("-", "_") in SUPER_ADMIN_CODES
        for c in codes
    )


class IsSuperAdmin(BasePermission):
    def has_permission(self, request, view):
        return is_super_admin(request.user)


def _serialize_profile(user):
    full_name = (
        getattr(user, "full_name", None)
        or (user.get_full_name().strip() if hasattr(user, "get_full_name") else "")
        or getattr(user, "email", "")
    )
    first_role = (
        UserBranchRole.objects.select_related("role", "branch")
        .filter(user=user, is_active=True)
        .first()
    )
    return {
        "name": full_name,
        "email": getattr(user, "email", ""),
        "phone": getattr(user, "phone", ""),
        "role": (
            first_role.role.name
            if first_role and first_role.role
            else "Super Administrator"
            if user.is_superuser
            else "User"
        ),
        "branch": (
            first_role.branch.name
            if first_role and first_role.branch
            else "Head Office"
        ),
    }


class SettingsOverviewView(APIView):
    """Returns profile, organization settings, and user preferences in one call."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        org = OrganizationSetting.get_solo()
        prefs, _ = UserPreference.objects.get_or_create(user=request.user)

        return Response(
            {
                "profile": _serialize_profile(request.user),
                "organization": OrganizationSettingSerializer(org).data,
                "preferences": UserPreferenceSerializer(prefs).data,
            }
        )


class ProfileSettingsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(_serialize_profile(request.user))

    def patch(self, request):
        serializer = ProfileUpdateSerializer(
            request.user, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(_serialize_profile(request.user))


class OrganizationSettingsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        org = OrganizationSetting.get_solo()
        return Response(OrganizationSettingSerializer(org).data)

    def patch(self, request):
        if not is_super_admin(request.user):
            return Response(
                {"detail": "Only Super Admins can update organization settings."},
                status=status.HTTP_403_FORBIDDEN,
            )
        org = OrganizationSetting.get_solo()
        serializer = OrganizationSettingSerializer(
            org, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class UserPreferenceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        prefs, _ = UserPreference.objects.get_or_create(user=request.user)
        return Response(UserPreferenceSerializer(prefs).data)

    def patch(self, request):
        prefs, _ = UserPreference.objects.get_or_create(user=request.user)
        serializer = UserPreferenceSerializer(
            prefs, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(
            data=request.data,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)

        user = request.user
        user.set_password(serializer.validated_data["new_password"])
        user.save(update_fields=["password"])

        return Response(
            {"message": "Password updated successfully."},
            status=status.HTTP_200_OK,
        )
from rest_framework.permissions import BasePermission

from backend.apps.accounts.models import Role
from backend.apps.accounts.services import get_active_branch_roles


class HasRole(BasePermission):
    """Allows access only to users holding at least one active allowed role."""

    allowed_roles = set()

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser:
            return True
        roles = getattr(view, "allowed_roles", self.allowed_roles)
        return get_active_branch_roles(user).filter(role__code__in=roles).exists()


class HasPermission(BasePermission):
    """Allows access only to users holding a specific permission codename."""

    required_permission = None

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser:
            return True
        codename = getattr(view, "required_permission", self.required_permission)
        if not codename:
            return False
        return (
            get_active_branch_roles(user)
            .filter(role__permissions__codename=codename)
            .exists()
        )


class BranchScopedQuerysetMixin:
    """Restricts querysets to the authenticated user's active assigned branches."""

    branch_field = "branch_id"

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user.is_superuser:
            return qs

        active_roles = get_active_branch_roles(user)
        if active_roles.filter(
            role__code=Role.Code.SUPER_ADMIN, branch__isnull=True
        ).exists():
            return qs

        branch_ids = active_roles.filter(branch__isnull=False).values_list(
            "branch_id", flat=True
        )
        return qs.filter(**{f"{self.branch_field}__in": branch_ids})

from django.db.models import Q
from django.utils import timezone


def get_active_branch_roles(user):
    """Return active UserBranchRole assignments for a user within their valid date window."""
    if not user or not user.is_authenticated:
        return user.user_branch_roles.none() if user else None

    today = timezone.localdate()
    return (
        user.user_branch_roles.filter(
            is_active=True,
            role__is_active=True,
        )
        .filter(Q(branch__isnull=True) | Q(branch__status="ACTIVE"))
        .filter(Q(active_from__isnull=True) | Q(active_from__lte=today))
        .filter(Q(active_to__isnull=True) | Q(active_to__gte=today))
        .select_related("branch", "role")
        .prefetch_related("role__permissions")
    )

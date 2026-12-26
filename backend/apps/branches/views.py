
from django.db.models import Count

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from backend.apps.branches.models import Branch
from backend.apps.branches.serializers import BranchSerializer


class SuperAdminOnly(IsAuthenticated):

    def has_permission(self, request, view):

        authenticated = super().has_permission(
            request, view
        )

        if not authenticated:
            return False

        if not request.user.is_superuser:
            raise PermissionDenied(
                "Superadmin access required."
            )

        return True


class BranchListCreateView(generics.ListCreateAPIView):

    serializer_class = BranchSerializer

    permission_classes = [SuperAdminOnly]

    queryset = Branch.objects.annotate(
        students_count=Count("students")
    )


class BranchDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = BranchSerializer

    permission_classes = [SuperAdminOnly]

    queryset = Branch.objects.annotate(
        students_count=Count("students")
    )

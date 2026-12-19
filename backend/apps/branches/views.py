from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.accounts.models import Role
from backend.apps.accounts.permissions import BranchScopedQuerysetMixin, HasRole
from backend.apps.branches.models import Branch
from backend.apps.branches.serializers import BranchSerializer


class BranchListCreateView(BranchScopedQuerysetMixin, APIView):
    """List authorized branches or create a new branch with an optional Branch Manager."""

    branch_field = "id"
    queryset = Branch.objects.prefetch_related(
        "user_branch_roles__user",
        "user_branch_roles__role",
    ).order_by("name")
    permission_classes = [IsAuthenticated, HasRole]
    allowed_roles = {
        Role.Code.SUPER_ADMIN,
        Role.Code.BRANCH_MANAGER,
        Role.Code.HR,
        Role.Code.SALES,
    }

    def get(self, request):
        qs = self.get_queryset()
        return Response(BranchSerializer(qs, many=True).data, status=status.HTTP_200_OK)

    def post(self, request):
        if not request.user.is_superuser and not request.user.user_branch_roles.filter(
            role__code=Role.Code.SUPER_ADMIN, is_active=True
        ).exists():
            return Response(
                {"detail": "Only Super Admin can create branches."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = BranchSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        branch = serializer.save()
        return Response(BranchSerializer(branch).data, status=status.HTTP_201_CREATED)


class BranchDetailView(APIView):
    """Retrieve, update, or delete a branch (Super Admin only for mutations)."""

    permission_classes = [IsAuthenticated, HasRole]
    allowed_roles = {Role.Code.SUPER_ADMIN}

    def get_object(self, pk):
        return (
            Branch.objects.prefetch_related(
                "user_branch_roles__user",
                "user_branch_roles__role",
            )
            .filter(pk=pk)
            .first()
        )

    def patch(self, request, pk):
        branch = self.get_object(pk)
        if not branch:
            return Response({"detail": "Branch not found."}, status=status.HTTP_404_NOT_FOUND)
        serializer = BranchSerializer(branch, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        branch = serializer.save()
        return Response(BranchSerializer(branch).data, status=status.HTTP_200_OK)

    def delete(self, request, pk):
        branch = self.get_object(pk)
        if not branch:
            return Response({"detail": "Branch not found."}, status=status.HTTP_404_NOT_FOUND)
        branch.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

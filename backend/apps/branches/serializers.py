from django.db import transaction
from rest_framework import serializers

from backend.apps.accounts.models import Role
from backend.apps.accounts.services import provision_user_with_role
from backend.apps.branches.models import Branch


class BranchSerializer(serializers.ModelSerializer):
    manager_name = serializers.CharField(write_only=True, required=False, allow_blank=True)
    manager_email = serializers.EmailField(write_only=True, required=False, allow_blank=True)
    manager_phone = serializers.CharField(write_only=True, required=False, allow_blank=True)

    manager = serializers.SerializerMethodField(read_only=True)
    manager_email_display = serializers.SerializerMethodField(read_only=True)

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
            "manager_email_display",
            "manager_name",
            "manager_email",
            "manager_phone",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def _get_manager_assignment(self, obj):
        for ubr in obj.user_branch_roles.all():
            if ubr.is_active and ubr.role.code == Role.Code.BRANCH_MANAGER:
                return ubr
        return None

    def get_manager(self, obj):
        ubr = self._get_manager_assignment(obj)
        if not ubr:
            return ""
        return ubr.user.full_name or ubr.user.email

    def get_manager_email_display(self, obj):
        ubr = self._get_manager_assignment(obj)
        return ubr.user.email if ubr else ""

    @transaction.atomic
    def create(self, validated_data):
        manager_name = validated_data.pop("manager_name", "").strip()
        manager_email = validated_data.pop("manager_email", "").strip()
        manager_phone = validated_data.pop("manager_phone", "").strip()

        branch = super().create(validated_data)

        if manager_email:
            user, _assignment, _pwd, _is_new = provision_user_with_role(
                email=manager_email,
                full_name=manager_name,
                phone=manager_phone,
                role_code=Role.Code.BRANCH_MANAGER,
                branch=branch,
                send_email=True,
            )
        return branch

    @transaction.atomic
    def update(self, instance, validated_data):
        manager_name = validated_data.pop("manager_name", "").strip()
        manager_email = validated_data.pop("manager_email", "").strip()
        manager_phone = validated_data.pop("manager_phone", "").strip()

        branch = super().update(instance, validated_data)

        if manager_email:
            user, _assignment, _pwd, _is_new = provision_user_with_role(
                email=manager_email,
                full_name=manager_name,
                phone=manager_phone,
                role_code=Role.Code.BRANCH_MANAGER,
                branch=branch,
                send_email=True,
            )
        return branch

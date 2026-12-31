from django.contrib.auth import get_user_model
from rest_framework import serializers

from backend.apps.settings.models import OrganizationSetting, UserPreference

User = get_user_model()


class OrganizationSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrganizationSetting
        fields = [
            "name",
            "email",
            "phone",
            "address",
            "timezone",
            "language",
            "brand_color",
            "updated_at",
        ]
        read_only_fields = ["updated_at"]


class UserPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreference
        fields = [
            "language",
            "timezone",
            "email_notifications",
            "push_notifications",
            "admission_updates",
            "employee_updates",
            "payment_updates",
            "security_alerts",
            "weekly_reports",
            "dark_mode",
            "brand_color",
            "two_factor_enabled",
            "updated_at",
        ]
        read_only_fields = ["updated_at"]


class ProfileUpdateSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255, required=False, allow_blank=True)
    email = serializers.EmailField(required=False)
    phone = serializers.CharField(max_length=32, required=False, allow_blank=True)
    designation = serializers.CharField(
        max_length=150, required=False, allow_blank=True
    )

    def update(self, instance, validated_data):
        name = validated_data.get("name")
        if name is not None:
            parts = name.strip().split(" ", 1)
            if hasattr(instance, "full_name"):
                instance.full_name = name.strip()
            if hasattr(instance, "first_name"):
                instance.first_name = parts[0]
            if hasattr(instance, "last_name"):
                instance.last_name = parts[1] if len(parts) > 1 else ""

        if "email" in validated_data and hasattr(instance, "email"):
            instance.email = validated_data["email"]

        if "phone" in validated_data and hasattr(instance, "phone"):
            instance.phone = validated_data["phone"]

        instance.save()
        return instance


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True, required=True)
    new_password = serializers.CharField(write_only=True, required=True, min_length=6)
    confirm_password = serializers.CharField(write_only=True, required=True)

    def validate(self, attrs):
        user = self.context["request"].user
        if not user.check_password(attrs["current_password"]):
            raise serializers.ValidationError(
                {"current_password": "Current password is incorrect."}
            )
        if attrs["new_password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {"confirm_password": "New password and confirmation do not match."}
            )
        return attrs
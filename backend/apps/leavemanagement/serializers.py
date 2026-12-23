from rest_framework import serializers

from backend.apps.leavemanagement.models import LeaveRequest


class LeaveRequestSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.user.get_full_name",
        read_only=True,
    )

    student_email = serializers.EmailField(
        source="student.user.email",
        read_only=True,
    )

    trainer_name = serializers.SerializerMethodField()

    class Meta:
        model = LeaveRequest

        fields = [
            "id",
            "student",
            "student_name",
            "student_email",
            "reason",
            "start_date",
            "end_date",
            "status",
            "trainer",
            "trainer_name",
            "trainer_remark",
            "reviewed_at",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "student",
            "status",
            "trainer",
            "trainer_name",
            "trainer_remark",
            "reviewed_at",
            "created_at",
            "updated_at",
        ]

    def get_trainer_name(self, obj):
        if obj.trainer:
            return obj.trainer.get_full_name()

        return None

    def validate(self, attrs):

        start_date = attrs.get("start_date")
        end_date = attrs.get("end_date")

        if start_date and end_date and end_date < start_date:
            raise serializers.ValidationError({
                "end_date": "End date cannot be before start date."
            })

        return attrs

    def validate_reason(self, value):

        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Leave reason cannot be empty."
            )

        return value
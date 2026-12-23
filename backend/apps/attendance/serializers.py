from rest_framework import serializers
from backend.apps.attendance.models import Attendance


class AttendanceSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source="student.name",
        read_only=True
    )

    student_email = serializers.CharField(
        source="student.email",
        read_only=True
    )

    batch_name = serializers.CharField(
        source="batch.name",
        read_only=True
    )

    batch_code = serializers.CharField(
        source="batch.code",
        read_only=True
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True
    )

    marked_by_name = serializers.CharField(
        source="marked_by.full_name",
        read_only=True,
        default=""
    )

    class Meta:
        model = Attendance
        fields = [
            "id",
            "student",
            "student_name",
            "student_email",
            "batch",
            "batch_name",
            "batch_code",
            "branch",
            "branch_name",
            "date",
            "status",
            "check_in",
            "check_out",
            "remarks",
            "marked_by",
            "marked_by_name",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "marked_by",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        student = attrs.get(
            "student",
            getattr(self.instance, "student", None)
        )

        batch = attrs.get(
            "batch",
            getattr(self.instance, "batch", None)
        )

        branch = attrs.get(
            "branch",
            getattr(self.instance, "branch", None)
        )

        if student and batch:
            if not batch.students.filter(id=student.id).exists():
                raise serializers.ValidationError(
                    "Student is not enrolled in this batch."
                )

        if batch and branch:
            if batch.branch_id != branch.id:
                raise serializers.ValidationError(
                    "Selected branch does not match the batch branch."
                )

        return attrs
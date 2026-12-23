
from rest_framework import serializers

from backend.apps.batches.models import Batch, BatchStudent


class BatchSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(
        source="course.title",
        read_only=True,
    )

    course_code = serializers.CharField(
        source="course.code",
        read_only=True,
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True,
    )

    student_count = serializers.SerializerMethodField()

    class Meta:
        model = Batch
        fields = [
            "id",
            "name",
            "code",
            "course",
            "course_name",
            "course_code",
            "branch",
            "branch_name",
            "instructor",
            "start_date",
            "end_date",
            "start_time",
            "end_time",
            "days",
            "status",
            "student_count",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]

    def get_student_count(self, obj):
        return obj.enrollments.filter(is_active=True).count()


class BatchStudentSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source="student.name",
        read_only=True,
    )

    student_email = serializers.EmailField(
        source="student.email",
        read_only=True,
    )

    batch_name = serializers.CharField(
        source="batch.name",
        read_only=True,
    )

    class Meta:
        model = BatchStudent
        fields = [
            "id",
            "batch",
            "batch_name",
            "student",
            "student_name",
            "student_email",
            "enrolled_at",
            "is_active",
        ]

        read_only_fields = [
            "id",
            "enrolled_at",
        ]

class ClassScheduleSerializer(serializers.Serializer):
    id = serializers.CharField()
    date = serializers.DateField()
    title = serializers.CharField()
    batch_code = serializers.CharField()
    course = serializers.CharField()
    trainer = serializers.CharField()
    start_time = serializers.TimeField()
    end_time = serializers.TimeField()
    room = serializers.CharField()
    branch = serializers.CharField()
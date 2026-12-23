from rest_framework import serializers
from backend.apps.courses.models import StudentCourse


class StudentCourseSerializer(serializers.ModelSerializer):
    title = serializers.CharField(
        source="course.title",
        read_only=True,
    )

    code = serializers.CharField(
        source="course.code",
        read_only=True,
    )

    instructor = serializers.CharField(
        source="course.instructor",
        read_only=True,
    )

    course_id = serializers.IntegerField(
        source="course.id",
        read_only=True,
    )

    class Meta:
        model = StudentCourse
        fields = [
            "id",
            "course_id",
            "title",
            "code",
            "instructor",
            "progress",
            "enrolled_at",
        ]
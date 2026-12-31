from rest_framework import serializers
from .models import Course


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = [
            "id",
            "name",
            "code",
            "duration",
            "category",
            "fee",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "code", "created_at", "updated_at"]

    def validate_fee(self, value):
        if value < 0:
            raise serializers.ValidationError("Course fee cannot be negative.")
        return value
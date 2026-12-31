from rest_framework import serializers
from .models import AcademicProgress


class AcademicProgressSerializer(serializers.ModelSerializer):
    branch_name = serializers.CharField(source="branch.name", read_only=True)

    class Meta:
        model = AcademicProgress
        fields = [
            "id",
            "student",
            "branch",
            "branch_name",
            "course",
            "completion",
            "trainer",
            "status",
            "updated_at",
            "created_at",
        ]
        read_only_fields = ["id", "updated_at", "created_at"]

    def validate_completion(self, value):
        if value < 0 or value > 100:
            raise serializers.ValidationError("Completion must be between 0 and 100.")
        return value
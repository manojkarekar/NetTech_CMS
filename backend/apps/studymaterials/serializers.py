
from rest_framework import serializers

from backend.apps.studymaterials.models import StudyMaterial


class StudyMaterialSerializer(serializers.ModelSerializer):

    course_name = serializers.CharField(
        source="course.name",
        read_only=True,
    )

    created_by_name = serializers.SerializerMethodField()

    class Meta:
        model = StudyMaterial

        fields = [
            "id",
            "course",
            "course_name",
            "title",
            "description",
            "material_format",
            "resource_url",
            "status",
            "created_by",
            "created_by_name",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_by",
            "created_by_name",
            "created_at",
            "updated_at",
        ]

    def get_created_by_name(self, obj):
        if obj.created_by:
            return (
                obj.created_by.get_full_name()
                or obj.created_by.username
            )

        return None

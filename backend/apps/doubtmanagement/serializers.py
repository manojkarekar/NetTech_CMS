from rest_framework import serializers

from backend.apps.doubtmanagement.models import Doubt


class DoubtSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.user.get_full_name",
        read_only=True
    )

    course_name = serializers.CharField(
        source="course.name",
        read_only=True
    )

    trainer_name = serializers.SerializerMethodField()

    class Meta:
        model = Doubt
        fields = "__all__"

        read_only_fields = [
            "student",
            "trainer",
            "status",
            "answer",
            "created_at",
            "updated_at",
        ]

    def get_trainer_name(self, obj):
        if obj.trainer:
            return obj.trainer.get_full_name()
        return None


class StudentDoubtCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Doubt

        fields = [
            "id",
            "course",
            "question",
        ]

        read_only_fields = [
            "id",
        ]

    def validate_question(self, value):
        if not value.strip():
            raise serializers.ValidationError(
                "Question cannot be empty."
            )

        return value.strip()


class TrainerDoubtUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Doubt

        fields = [
            "id",
            "student",
            "course",
            "question",
            "answer",
            "status",
        ]

        read_only_fields = [
            "student",
            "course",
            "question",
        ]
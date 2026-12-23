
from rest_framework import serializers

from backend.apps.assignment.models import (
    Assignment,
    AssignmentSubmission,
)


class AssignmentSerializer(serializers.ModelSerializer):

    course_name = serializers.CharField(
        source="course.name",
        read_only=True,
    )

    trainer_name = serializers.CharField(
        source="created_by.full_name",
        read_only=True,
    )

    class Meta:
        model = Assignment
        fields = [
            "id",
            "course",
            "course_name",
            "title",
            "description",
            "instructions",
            "due_date",
            "total_marks",
            "status",
            "trainer_name",
            "created_by",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_by",
            "created_at",
            "updated_at",
        ]


class AssignmentSubmissionSerializer(
    serializers.ModelSerializer
):

    assignment_title = serializers.CharField(
        source="assignment.title",
        read_only=True,
    )

    student_name = serializers.CharField(
        source="student.name",
        read_only=True,
    )

    class Meta:
        model = AssignmentSubmission
        fields = [
            "id",
            "assignment",
            "assignment_title",
            "student",
            "student_name",
            "answer",
            "file",
            "status",
            "marks_obtained",
            "trainer_feedback",
            "submitted_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "student",
            "status",
            "marks_obtained",
            "trainer_feedback",
            "submitted_at",
            "updated_at",
        ]


class TrainerSubmissionReviewSerializer(
    serializers.ModelSerializer
):

    class Meta:
        model = AssignmentSubmission
        fields = [
            "status",
            "marks_obtained",
            "trainer_feedback",
        ]

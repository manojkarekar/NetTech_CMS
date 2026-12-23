
from rest_framework import serializers

from backend.apps.examinations.models import StudentExamination


class StudentExaminationSerializer(serializers.ModelSerializer):

    course_name = serializers.CharField(
        source="course.name",
        read_only=True,
    )

    student_name = serializers.CharField(
        source="student.name",
        read_only=True,
    )

    percentage = serializers.ReadOnlyField()

    class Meta:
        model = StudentExamination

        fields = [
            "id",
            "student",
            "student_name",
            "course",
            "course_name",
            "title",
            "exam_date",
            "start_time",
            "end_time",
            "max_marks",
            "obtained_marks",
            "percentage",
            "status",
            "remarks",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "percentage",
            "created_at",
            "updated_at",
        ]

    def validate(self, data):
        max_marks = data.get(
            "max_marks",
            getattr(self.instance, "max_marks", 100),
        )

        obtained_marks = data.get(
            "obtained_marks",
            getattr(self.instance, "obtained_marks", None),
        )

        start_time = data.get(
            "start_time",
            getattr(self.instance, "start_time", None),
        )

        end_time = data.get(
            "end_time",
            getattr(self.instance, "end_time", None),
        )

        if max_marks <= 0:
            raise serializers.ValidationError(
                {"max_marks": "Maximum marks must be greater than zero."}
            )

        if obtained_marks is not None:
            if obtained_marks < 0 or obtained_marks > max_marks:
                raise serializers.ValidationError(
                    {
                        "obtained_marks":
                        "Obtained marks must be between 0 and maximum marks."
                    }
                )

        if start_time and end_time and start_time >= end_time:
            raise serializers.ValidationError(
                {"end_time": "End time must be later than start time."}
            )

        return data

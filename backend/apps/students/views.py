from django.contrib.auth import get_user_model
from django.db import transaction
from rest_framework import generics, status
from rest_framework.exceptions import NotFound
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.students.models import (
    Student,
    StudentAssessmentResult,
    StudentCourseProgress,
)
from backend.apps.students.serializers import (
    StudentAssessmentResultSerializer,
    StudentCourseProgressSerializer,
    StudentSerializer,
)

User = get_user_model()


# =========================================================
# MY STUDENT PROFILE
# =========================================================

class MyStudentProfileView(generics.RetrieveAPIView):
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        student = (
            Student.objects.select_related("branch", "user")
            .filter(user_id=self.request.user.id)
            .first()
        )

        if not student:
            raise NotFound(
                "Student profile not found for this account. "
                "Please contact the administrator."
            )

        return student


# =========================================================
# MY ACADEMIC PROGRESS
# =========================================================

class MyAcademicProgressView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        student = Student.objects.filter(
            email__iexact=request.user.email
        ).first()

        if not student:
            return Response(
                {
                    "detail": "Student profile not found for this account."
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        course_progress = StudentCourseProgress.objects.filter(
            student=student
        ).select_related("course")

        assessments = StudentAssessmentResult.objects.filter(
            student=student,
            is_published=True,
        ).select_related("course")

        assignment_results = assessments.filter(
            assessment_type=StudentAssessmentResult.AssessmentType.ASSIGNMENT
        )

        exam_results = assessments.filter(
            assessment_type=StudentAssessmentResult.AssessmentType.EXAM
        )

        def average_percentage(queryset):
            percentages = []

            for item in queryset:
                if item.max_score and item.max_score > 0:
                    percentage = (
                        float(item.score) / float(item.max_score)
                    ) * 100
                    percentages.append(percentage)

            if not percentages:
                return 0

            return round(sum(percentages) / len(percentages), 2)

        overall_percentage = average_percentage(assessments)
        assignment_average = average_percentage(assignment_results)
        exam_average = average_percentage(exam_results)

        return Response(
            {
                "stats": {
                    "overall_performance": overall_percentage,
                    "assignment_average": assignment_average,
                    "exam_average": exam_average,
                },
                "courses": StudentCourseProgressSerializer(
                    course_progress,
                    many=True,
                ).data,
                "assessments": StudentAssessmentResultSerializer(
                    assessments,
                    many=True,
                ).data,
            }
        )


# =========================================================
# STUDENT LIST & CREATE
# =========================================================

class StudentListCreateView(generics.ListCreateAPIView):
    queryset = Student.objects.select_related("branch", "user").all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]


# =========================================================
# STUDENT DETAIL
# =========================================================

class StudentDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Student.objects.select_related("branch", "user").all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]

    def perform_destroy(self, instance):
        user = instance.user
        email = (instance.email or "").strip()

        with transaction.atomic():
            instance.delete()

            if user is not None:
                user.delete()
            elif email:
                User.objects.filter(email__iexact=email).exclude(
                    is_superuser=True
                ).delete()
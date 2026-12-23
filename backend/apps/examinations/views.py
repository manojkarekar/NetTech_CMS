
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser

from backend.apps.examinations.models import StudentExamination
from backend.apps.examinations.serializers import (
    StudentExaminationSerializer,
)


class MyExaminationsView(generics.ListAPIView):
    serializer_class = StudentExaminationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            StudentExamination.objects
            .filter(student__user=self.request.user)
            .select_related("student", "course")
            .order_by("exam_date", "start_time")
        )


class ExaminationListCreateView(generics.ListCreateAPIView):
    queryset = StudentExamination.objects.select_related(
        "student", "course"
    )
    serializer_class = StudentExaminationSerializer
    permission_classes = [IsAdminUser]


class ExaminationDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = StudentExamination.objects.select_related(
        "student", "course"
    )
    serializer_class = StudentExaminationSerializer
    permission_classes = [IsAdminUser]

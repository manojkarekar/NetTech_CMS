from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from backend.apps.doubtmanagement.models import Doubt
from backend.apps.doubtmanagement.serializers import (
    DoubtSerializer,
    StudentDoubtCreateSerializer,
    TrainerDoubtUpdateSerializer,
)

from backend.apps.doubtmanagement.permissions import (
    IsTrainer,
    IsStudent,
)

from backend.apps.students.models import Student


# ==========================================
# TRAINER: LIST AND CREATE
# ==========================================

class TrainerDoubtListCreateView(generics.ListCreateAPIView):

    permission_classes = [IsAuthenticated, IsTrainer]

    queryset = Doubt.objects.all().select_related(
        "student",
        "course",
        "trainer",
    )

    serializer_class = DoubtSerializer

    def get_serializer_class(self):
        if self.request.method == "POST":
            return TrainerDoubtUpdateSerializer

        return DoubtSerializer

    def perform_create(self, serializer):
        serializer.save(trainer=self.request.user)


# ==========================================
# TRAINER: READ, UPDATE, DELETE
# ==========================================

class TrainerDoubtDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    permission_classes = [IsAuthenticated, IsTrainer]

    queryset = Doubt.objects.all().select_related(
        "student",
        "course",
        "trainer",
    )

    serializer_class = TrainerDoubtUpdateSerializer

    def get_serializer_class(self):
        if self.request.method == "GET":
            return DoubtSerializer

        return TrainerDoubtUpdateSerializer


# ==========================================
# STUDENT: READ OWN DOUBTS
# ==========================================

class StudentDoubtListView(generics.ListAPIView):

    permission_classes = [IsAuthenticated, IsStudent]

    serializer_class = DoubtSerializer

    def get_queryset(self):

        student = Student.objects.filter(
            user=self.request.user
        ).first()

        if not student:
            return Doubt.objects.none()

        return Doubt.objects.filter(
            student=student
        ).select_related(
            "student",
            "course",
            "trainer",
        )


# ==========================================
# STUDENT: CREATE DOUBT
# ==========================================

class StudentDoubtCreateView(generics.CreateAPIView):

    permission_classes = [IsAuthenticated, IsStudent]

    serializer_class = StudentDoubtCreateSerializer

    def perform_create(self, serializer):

        student = Student.objects.filter(
            user=self.request.user
        ).first()

        if not student:
            raise PermissionDenied(
                "Student profile not found."
            )

        serializer.save(
            student=student,
            status="PENDING",
        )


# ==========================================
# STUDENT: READ OWN DOUBT DETAIL / STATUS
# ==========================================

class StudentDoubtDetailView(generics.RetrieveAPIView):

    permission_classes = [IsAuthenticated, IsStudent]

    serializer_class = DoubtSerializer

    def get_queryset(self):

        student = Student.objects.filter(
            user=self.request.user
        ).first()

        if not student:
            return Doubt.objects.none()

        return Doubt.objects.filter(
            student=student
        ).select_related(
            "student",
            "course",
            "trainer",
        )
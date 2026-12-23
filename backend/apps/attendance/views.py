from django.utils import timezone

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from backend.apps.attendance.models import Attendance
from backend.apps.attendance.serializers import AttendanceSerializer
from backend.apps.students.models import Student


class AttendanceListCreateView(generics.ListCreateAPIView):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        queryset = Attendance.objects.select_related(
            "student",
            "batch",
            "branch",
            "marked_by",
        )

        # Super Admin: all attendance
        if user.is_superuser:
            pass

        # Staff/admin access
        elif user.is_staff:
            pass

        # Student: only their own records
        else:
            student = Student.objects.filter(
                user=user
            ).first()

            if not student:
                return Attendance.objects.none()

            queryset = queryset.filter(
                student=student
            )

        date = self.request.query_params.get("date")
        batch = self.request.query_params.get("batch")
        student = self.request.query_params.get("student")
        status = self.request.query_params.get("status")
        branch = self.request.query_params.get("branch")

        if date:
            queryset = queryset.filter(date=date)

        if batch:
            queryset = queryset.filter(batch_id=batch)

        if student:
            queryset = queryset.filter(student_id=student)

        if status:
            queryset = queryset.filter(status=status)

        if branch:
            queryset = queryset.filter(branch_id=branch)

        return queryset.order_by("-date")

    def perform_create(self, serializer):
        user = self.request.user

        if not (user.is_superuser or user.is_staff):
            raise PermissionDenied(
                "You do not have permission to mark attendance."
            )

        serializer.save(marked_by=user)


class AttendanceDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        queryset = Attendance.objects.select_related(
            "student",
            "batch",
            "branch",
            "marked_by",
        )

        if user.is_superuser or user.is_staff:
            return queryset

        student = Student.objects.filter(
            user=user
        ).first()

        if not student:
            return Attendance.objects.none()

        return queryset.filter(student=student)

    def perform_update(self, serializer):
        user = self.request.user

        if not (user.is_superuser or user.is_staff):
            raise PermissionDenied(
                "You cannot update attendance."
            )

        serializer.save(marked_by=user)

    def perform_destroy(self, instance):
        user = self.request.user

        if not (user.is_superuser or user.is_staff):
            raise PermissionDenied(
                "You cannot delete attendance."
            )

        instance.delete()


class MyAttendanceView(generics.ListAPIView):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        student = Student.objects.filter(
            user=self.request.user
        ).first()

        if not student:
            return Attendance.objects.none()

        return Attendance.objects.filter(
            student=student
        ).select_related(
            "student",
            "batch",
            "branch",
            "marked_by",
        ).order_by("-date")

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from backend.apps.courses.models import StudentCourse
from backend.apps.courses.serializers import StudentCourseSerializer
from backend.apps.students.models import Student


class MyCoursesView(generics.ListAPIView):
    serializer_class = StudentCourseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        student = Student.objects.filter(
            user=self.request.user,
            status="ACTIVE",
        ).first()

        if not student:
            return StudentCourse.objects.none()

        return (
            StudentCourse.objects.filter(
                student=student,
                course__status="ACTIVE",
            )
            .select_related("course")
            .order_by("-enrolled_at")
        )

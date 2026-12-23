
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from backend.apps.batches.models import Batch, BatchStudent
from backend.apps.batches.serializers import (
    BatchSerializer,
    BatchStudentSerializer,
)
from backend.apps.students.models import Student
from backend.apps.batches.serializers import ClassScheduleSerializer
from django.utils import timezone
from datetime import timedelta


class BatchListCreateView(generics.ListCreateAPIView):
    queryset = Batch.objects.select_related(
        "course",
        "branch",
    ).all()

    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]


class BatchDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Batch.objects.select_related(
        "course",
        "branch",
    ).all()

    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]


class BatchStudentListCreateView(generics.ListCreateAPIView):
    queryset = BatchStudent.objects.select_related(
        "student",
        "batch",
    ).all()

    serializer_class = BatchStudentSerializer
    permission_classes = [IsAuthenticated]


class MyBatchesView(generics.ListAPIView):
    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        student = Student.objects.filter(
            email__iexact=self.request.user.email
        ).first()

        if not student:
            return Batch.objects.none()

        return Batch.objects.filter(
            enrollments__student=student,
            enrollments__is_active=True,
        ).select_related(
            "course",
            "branch",
        ).distinct()



WEEKDAYS = {
    "MON": 0,
    "MONDAY": 0,
    "TUE": 1,
    "TUESDAY": 1,
    "WED": 2,
    "WEDNESDAY": 2,
    "THU": 3,
    "THURSDAY": 3,
    "FRI": 4,
    "FRIDAY": 4,
    "SAT": 5,
    "SATURDAY": 5,
    "SUN": 6,
    "SUNDAY": 6,
}


def parse_batch_days(days):
    """
    Supports:
    Monday, Wednesday, Friday
    Mon, Wed, Fri
    Monday-Friday
    Mon-Fri
    """

    if not days:
        return set()

    days = days.upper().replace(" ", "")

    if "-" in days:
        start, end = days.split("-", 1)

        if start in WEEKDAYS and end in WEEKDAYS:
            first = WEEKDAYS[start]
            last = WEEKDAYS[end]

            if first <= last:
                return set(range(first, last + 1))

    result = set()

    for value in days.replace("/", ",").split(","):
        if value in WEEKDAYS:
            result.add(WEEKDAYS[value])

    return result


class MyClassScheduleView(generics.ListAPIView):

    serializer_class = ClassScheduleSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return []

    def list(self, request, *args, **kwargs):

        today = timezone.localdate()
        last_day = today + timedelta(days=6)

        student = Student.objects.filter(
            user=request.user,
            status="ACTIVE",
        ).first()

        if not student:
            return super().list(request, *args, **kwargs)

        enrollments = BatchStudent.objects.filter(
            student=student,
            is_active=True,
            batch__status__in=["ACTIVE", "UPCOMING"],
            batch__start_date__lte=last_day,
            batch__end_date__gte=today,
        ).select_related(
            "batch",
            "batch__course",
            "batch__branch",
        )

        schedule = []

        for enrollment in enrollments:

            batch = enrollment.batch

            scheduled_days = parse_batch_days(batch.days)

            for day_offset in range(7):

                class_date = today + timedelta(days=day_offset)

                if not (
                    batch.start_date
                    <= class_date
                    <= batch.end_date
                ):
                    continue

                if class_date.weekday() not in scheduled_days:
                    continue

                start_datetime = datetime.combine(
                    class_date,
                    batch.start_time,
                )

                end_datetime = datetime.combine(
                    class_date,
                    batch.end_time,
                )

                if timezone.is_aware(timezone.now()):
                    start_datetime = timezone.make_aware(
                        start_datetime,
                        timezone.get_current_timezone(),
                    )

                    end_datetime = timezone.make_aware(
                        end_datetime,
                        timezone.get_current_timezone(),
                    )

                # Hide sessions which have already finished.
                if end_datetime <= timezone.now():
                    continue

                schedule.append({
                    "id": f"{batch.id}-{class_date.isoformat()}",
                    "date": class_date,
                    "title": batch.name,
                    "batch_code": batch.code,
                    "course": batch.course.title,
                    "trainer": batch.instructor or "Trainer not assigned",
                    "start_time": batch.start_time,
                    "end_time": batch.end_time,
                    "room": batch.branch.name,
                    "branch": batch.branch.name,
                })

        schedule.sort(
            key=lambda item: (
                item["date"],
                item["start_time"],
            )
        )

        serializer = self.get_serializer(
            schedule,
            many=True,
        )

        return self.get_paginated_response(serializer.data) \
            if self.paginator and self.paginator.page \
            else self._response(serializer.data)

    def _response(self, data):
        from rest_framework.response import Response
        return Response(data)

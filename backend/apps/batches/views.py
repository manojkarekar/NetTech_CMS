from django.db import transaction
from django.db.models import Count

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError

from backend.apps.batches.models import Batch
from backend.apps.batches.serializers import BatchSerializer


class BatchListCreateView(generics.ListCreateAPIView):

    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Batch.objects
            .select_related("branch", "trainer")
            .annotate(
                total_students=Count("students")
            )
        )


class BatchDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Batch.objects.select_related(
            "branch",
            "trainer",
        )


class BatchEnrollStudentsView(generics.GenericAPIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        batch = generics.get_object_or_404(
            Batch.objects.select_related("branch"),
            pk=pk,
        )

        student_ids = request.data.get(
            "student_ids",
            [],
        )

        if not isinstance(student_ids, list) or not student_ids:
            raise ValidationError({
                "student_ids": "Provide a list of student IDs."
            })

        with transaction.atomic():

            students = Student.objects.filter(
                id__in=student_ids,
                branch=batch.branch,
            )

            if students.count() != len(set(student_ids)):
                raise ValidationError({
                    "students": (
                        "Some students do not belong to this branch."
                    )
                })

            existing_count = batch.students.count()

            new_students = students.exclude(
                enrolled_batches=batch
            )

            new_count = new_students.count()

            if existing_count + new_count > batch.capacity:
                raise ValidationError({
                    "capacity": "Batch capacity exceeded."
                })

            batch.students.add(*new_students)

        return Response({
            "message": "Students enrolled successfully.",
            "student_count": batch.students.count(),
        })
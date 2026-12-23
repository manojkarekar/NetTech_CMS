
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, IsAdminUser

from backend.apps.studymaterials.serializers import StudyMaterialSerializer
from backend.apps.studymaterials.models import StudyMaterial


class MyStudyMaterialsView(generics.ListAPIView):
    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = StudyMaterial.objects.filter(
            status=StudyMaterial.Status.ACTIVE
        ).select_related("course", "created_by")

        course_id = self.request.query_params.get("course")

        if course_id:
            queryset = queryset.filter(course_id=course_id)

        return queryset


class StudyMaterialListCreateView(generics.ListCreateAPIView):
    queryset = StudyMaterial.objects.select_related(
        "course", "created_by"
    )
    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAdminUser]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class StudyMaterialDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = StudyMaterial.objects.select_related(
        "course", "created_by"
    )
    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAdminUser]

    def perform_update(self, serializer):
        serializer.save()

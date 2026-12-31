from rest_framework import filters, permissions, status, viewsets
from rest_framework.response import Response

from .models import Course
from .serializers import CourseSerializer
from .services import (
    create_course,
    delete_course,
    list_courses,
    update_course,
)


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]
    http_method_names = ["get", "post", "put", "patch", "delete", "head", "options"]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["name", "code", "category"]
    ordering_fields = ["id", "name", "code", "fee", "status", "created_at"]
    ordering = ["-id"]

    def get_queryset(self):
        return list_courses(
            search=self.request.query_params.get("search", ""),
            status=self.request.query_params.get("status", "All"),
            category=self.request.query_params.get("category", "All"),
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        course = create_course(serializer.validated_data)
        output = self.get_serializer(course)
        return Response(output.data, status=status.HTTP_201_CREATED)

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop("partial", False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        course = update_course(instance, serializer.validated_data)
        return Response(self.get_serializer(course).data)

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        delete_course(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)
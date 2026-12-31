from django.db.models import Q
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import AcademicProgress
from .serializers import AcademicProgressSerializer


class AcademicProgressListCreateView(generics.ListCreateAPIView):
    serializer_class = AcademicProgressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = AcademicProgress.objects.select_related("branch").all()

        search = self.request.query_params.get("search", "").strip()
        status_filter = self.request.query_params.get("status", "").strip()
        branch_filter = self.request.query_params.get("branch", "").strip()
        sort = self.request.query_params.get("sort", "").strip()

        if search:
            queryset = queryset.filter(
                Q(student__icontains=search)
                | Q(course__icontains=search)
                | Q(trainer__icontains=search)
                | Q(branch__name__icontains=search)
            )

        if status_filter and status_filter != "All":
            queryset = queryset.filter(status=status_filter)

        if branch_filter and branch_filter != "All":
            if branch_filter.isdigit():
                queryset = queryset.filter(branch_id=int(branch_filter))
            else:
                queryset = queryset.filter(branch__name__iexact=branch_filter)

        if sort == "branch_asc":
            queryset = queryset.order_by("branch__name", "student")
        elif sort == "branch_desc":
            queryset = queryset.order_by("-branch__name", "student")

        return queryset


class AcademicProgressDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AcademicProgress.objects.select_related("branch").all()
    serializer_class = AcademicProgressSerializer
    permission_classes = [IsAuthenticated]
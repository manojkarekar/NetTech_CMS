from rest_framework import filters, permissions, viewsets

from .models import Batch
from .serializers import BatchSerializer


class BatchViewSet(viewsets.ModelViewSet):
    queryset = Batch.objects.select_related("course", "branch", "trainer").all()
    serializer_class = BatchSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["name", "code", "course__name", "branch__code", "branch__name"]
    ordering_fields = ["id", "name", "code", "capacity", "status", "created_at"]
    ordering = ["-id"]

    def get_queryset(self):
        qs = super().get_queryset()
        status_param = self.request.query_params.get("status")
        if status_param and status_param.upper() != "ALL":
            qs = qs.filter(status__iexact=status_param)
        return qs
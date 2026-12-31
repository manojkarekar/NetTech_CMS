from django.db.models import Q
from rest_framework import filters, viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Trainer
from .serializers import TrainerSerializer


class TrainerViewSet(viewsets.ModelViewSet):
    serializer_class = TrainerSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["created_at", "name", "status"]
    ordering = ["-created_at"]

    def get_queryset(self):
        queryset = Trainer.objects.select_related("branch")

        search = self.request.query_params.get("search", "").strip()
        status_param = self.request.query_params.get("status", "").strip().upper()
        branch_id = self.request.query_params.get("branch", "").strip()

        if status_param in Trainer.Status.values:
            queryset = queryset.filter(status=status_param)

        if branch_id.isdigit():
            queryset = queryset.filter(branch_id=int(branch_id))

        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(email__icontains=search)
                | Q(specialization__icontains=search)
                | Q(branch__name__icontains=search)
            )

        return queryset
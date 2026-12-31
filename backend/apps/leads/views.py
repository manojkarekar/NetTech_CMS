from django.db.models import Q
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.leads.models import Lead
from backend.apps.leads.serializers import LeadSerializer


class LeadListCreateView(generics.ListCreateAPIView):
    serializer_class = LeadSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Lead.objects.select_related("course", "branch").all()

        status_param = self.request.query_params.get("status")
        if status_param and status_param.lower() != "all":
            queryset = queryset.filter(status__iexact=status_param)

        branch_param = self.request.query_params.get("branch")
        if branch_param and branch_param.lower() != "all":
            if branch_param.isdigit():
                queryset = queryset.filter(branch_id=int(branch_param))
            else:
                queryset = queryset.filter(branch__code__iexact=branch_param)

        course_param = self.request.query_params.get("course")
        if course_param and course_param.lower() != "all":
            if course_param.isdigit():
                queryset = queryset.filter(course_id=int(course_param))
            else:
                queryset = queryset.filter(course__code__iexact=course_param)

        search = (self.request.query_params.get("search") or "").strip()
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search)
                | Q(email__icontains=search)
                | Q(phone__icontains=search)
                | Q(source__icontains=search)
            )

        return queryset


class LeadDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Lead.objects.select_related("course", "branch").all()
    serializer_class = LeadSerializer
    permission_classes = [IsAuthenticated]


class LeadStatusUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        lead = Lead.objects.filter(pk=pk).first()
        if not lead:
            return Response({"detail": "Lead not found."}, status=status.HTTP_404_NOT_FOUND)

        new_status = request.data.get("status")
        valid_statuses = {choice.value for choice in Lead.Status}
        if new_status not in valid_statuses:
            return Response(
                {"status": f"Invalid status. Choose from: {', '.join(sorted(valid_statuses))}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        lead.status = new_status
        lead.save(update_fields=["status", "updated_at"])
        return Response(LeadSerializer(lead).data)
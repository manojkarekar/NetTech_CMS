from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework import status

from .models import HRProfile
from .serializers import HRCreateSerializer, HRListSerializer


class HRCreateView(generics.CreateAPIView):

    queryset = HRProfile.objects.all()
    serializer_class = HRCreateSerializer

    permission_classes = [
        permissions.IsAuthenticated
    ]

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        hr = serializer.save()

        return Response(
            {
                "message": "HR account created successfully.",
                "hr": {
                    "id": hr.id,
                    "employee_name": hr.user.full_name,
                    "email": hr.user.email,
                    "branch": hr.branch.name,
                    "designation": hr.get_designation_display(),
                }
            },
            status=status.HTTP_201_CREATED
        )


class HRListView(generics.ListAPIView):

    queryset = HRProfile.objects.select_related(
        "user",
        "branch"
    )

    serializer_class = HRListSerializer

    permission_classes = [
        permissions.IsAuthenticated
    ]
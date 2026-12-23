from django.shortcuts import get_object_or_404
from django.http import FileResponse
from django.db import transaction

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.exceptions import NotFound, PermissionDenied

from backend.apps.certificates.models import Certificate
from backend.apps.certificates.serializers import (
    HRCertificateUploadSerializer,
    StudentCertificateSerializer,
)
from backend.apps.students.models import Student


class HRCertificateUploadView(APIView):

    permission_classes = [IsAuthenticated, IsAdminUser]

    parser_classes = [
        MultiPartParser,
        FormParser,
    ]

    def post(self, request):

        serializer = HRCertificateUploadSerializer(
            data=request.data,
        )

        serializer.is_valid(raise_exception=True)

        with transaction.atomic():

            certificate = serializer.save(
                uploaded_by=request.user,
            )

        return Response(
            {
                "message": "Certificate uploaded successfully.",
                "certificate": {
                    "id": certificate.id,
                    "title": certificate.title,
                    "certificate_number": (
                        certificate.certificate_number
                    ),
                    "issued_date": certificate.issued_date,
                },
            },
            status=status.HTTP_201_CREATED,
        )


class StudentCertificateListView(generics.ListAPIView):

    serializer_class = StudentCertificateSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        student = Student.objects.filter(
            user=self.request.user,
            status="ACTIVE",
        ).first()

        if not student:
            raise NotFound(
                "Active student profile not found."
            )

        return Certificate.objects.filter(
            student=student,
        ).order_by("-issued_date")


class StudentCertificateDownloadView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        student = Student.objects.filter(
            user=request.user,
            status="ACTIVE",
        ).first()

        if not student:
            raise NotFound(
                "Active student profile not found."
            )

        certificate = get_object_or_404(
            Certificate,
            pk=pk,
            student=student,
        )

        if not certificate.certificate_file:
            raise NotFound(
                "Certificate file not found."
            )

        return FileResponse(
            certificate.certificate_file.open("rb"),
            as_attachment=True,
            filename=(
                f"{certificate.certificate_number}.pdf"
            ),
            content_type="application/pdf",
        )
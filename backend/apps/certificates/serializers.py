from rest_framework import serializers

from backend.apps.certificates.models import Certificate
from backend.apps.students.models import Student


class HRCertificateUploadSerializer(serializers.ModelSerializer):

    student_id = serializers.PrimaryKeyRelatedField(
        queryset=Student.objects.filter(status="ACTIVE"),
        source="student",
    )

    class Meta:
        model = Certificate
        fields = [
            "student_id",
            "title",
            "certificate_number",
            "certificate_file",
            "issued_date",
        ]

    def validate_certificate_file(self, file):

        if not file.name.lower().endswith(".pdf"):
            raise serializers.ValidationError(
                "Only PDF certificates are allowed."
            )

        if file.size > 10 * 1024 * 1024:
            raise serializers.ValidationError(
                "Certificate file must be below 10 MB."
            )

        return file


class StudentCertificateSerializer(serializers.ModelSerializer):

    student_name = serializers.CharField(
        source="student.user.get_full_name",
        read_only=True,
    )

    download_url = serializers.SerializerMethodField()

    class Meta:
        model = Certificate
        fields = [
            "id",
            "title",
            "certificate_number",
            "issued_date",
            "student_name",
            "download_url",
            "created_at",
        ]

    def get_download_url(self, obj):

        request = self.context.get("request")

        url = f"/api/v1/certificates/student/{obj.id}/download/"

        if request:
            return request.build_absolute_uri(url)

        return url
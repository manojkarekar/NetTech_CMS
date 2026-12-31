from rest_framework import serializers


class ReportColumnSerializer(serializers.Serializer):
    key = serializers.CharField()
    label = serializers.CharField()
    date = serializers.BooleanField(required=False, default=False)
    badge = serializers.BooleanField(required=False, default=False)


class AdmissionReportRowSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    applicant = serializers.CharField()
    branch = serializers.CharField()
    course = serializers.CharField()
    source = serializers.CharField()
    date = serializers.CharField(allow_blank=True)
    status = serializers.CharField()


class StudentReportRowSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    studentId = serializers.CharField()
    name = serializers.CharField()
    branch = serializers.CharField()
    course = serializers.CharField()
    contact = serializers.CharField()
    date = serializers.CharField(allow_blank=True)
    feeStatus = serializers.CharField()


class EmployeeReportRowSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    employee = serializers.CharField()
    department = serializers.CharField()
    branch = serializers.CharField()
    designation = serializers.CharField()
    date = serializers.CharField(allow_blank=True)
    status = serializers.CharField()


class FeeReportRowSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    receiptId = serializers.CharField()
    student = serializers.CharField()
    branch = serializers.CharField()
    amount = serializers.DecimalField(max_digits=12, decimal_places=2)
    method = serializers.CharField()
    date = serializers.CharField(allow_blank=True)
    status = serializers.CharField()


class ReportPreviewResponseSerializer(serializers.Serializer):
    report_type = serializers.CharField()
    count = serializers.IntegerField()
    columns = ReportColumnSerializer(many=True)
    results = serializers.ListField(child=serializers.DictField())
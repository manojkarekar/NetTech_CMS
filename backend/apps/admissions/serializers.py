from django.apps import apps
from rest_framework import serializers

from backend.apps.admissions.models import Admission


def _get_course_model():
    return apps.get_model("courses", "Course")


def _get_branch_model():
    return apps.get_model("branches", "Branch")


def _get_course_queryset():
    return _get_course_model().objects.all()


def _get_branch_queryset():
    return _get_branch_model().objects.all()


def _lookup_course_by_code(code_value):
    raw = (code_value or "").strip()
    if not raw:
        return None

    Course = _get_course_model()
    for field_name in ("code", "course_code"):
        if hasattr(Course, field_name):
            course = Course.objects.filter(**{f"{field_name}__iexact": raw}).first()
            if course:
                return course
    return None


def _lookup_branch_by_code(code_value):
    raw = (code_value or "").strip()
    if not raw:
        return None

    Branch = _get_branch_model()
    for field_name in ("code", "branch_code"):
        if hasattr(Branch, field_name):
            branch = Branch.objects.filter(**{f"{field_name}__iexact": raw}).first()
            if branch:
                return branch
    return None


class AdmissionSerializer(serializers.ModelSerializer):
    # Accepts frontend `name` alias while persisting to `applicant_name`
    name = serializers.CharField(source="applicant_name", required=False, allow_blank=False)
    applicant_name = serializers.CharField(required=False, allow_blank=False)

    # Optional FK inputs so code-based lookups pass DRF field validation
    course = serializers.PrimaryKeyRelatedField(
        queryset=_get_course_queryset(),
        required=False,
        allow_null=True,
    )
    branch = serializers.PrimaryKeyRelatedField(
        queryset=_get_branch_queryset(),
        required=False,
        allow_null=True,
    )

    # Code-based write inputs (matches your Courses / Batches / Students lookup style)
    course_code = serializers.CharField(write_only=True, required=False, allow_blank=True)
    branch_code = serializers.CharField(write_only=True, required=False, allow_blank=True)

    # Read-only display fields
    course_code_display = serializers.SerializerMethodField()
    course_name = serializers.SerializerMethodField()
    branch_code_display = serializers.SerializerMethodField()
    branch_name = serializers.SerializerMethodField()

    # Frontend-friendly date alias
    date = serializers.DateField(source="admission_date", required=False)

    class Meta:
        model = Admission
        fields = [
            "id",
            "name",
            "applicant_name",
            "email",
            "phone",
            "course",
            "course_code",
            "course_code_display",
            "course_name",
            "branch",
            "branch_code",
            "branch_code_display",
            "branch_name",
            "source",
            "date",
            "admission_date",
            "status",
            "notes",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if "course" in self.fields:
            self.fields["course"].queryset = _get_course_queryset()
        if "branch" in self.fields:
            self.fields["branch"].queryset = _get_branch_queryset()

    def get_course_code_display(self, obj):
        course = getattr(obj, "course", None)
        if not course:
            return None
        for field_name in ("code", "course_code"):
            if hasattr(course, field_name):
                return getattr(course, field_name)
        return None

    def get_course_name(self, obj):
        course = getattr(obj, "course", None)
        return getattr(course, "name", None) if course else None

    def get_branch_code_display(self, obj):
        branch = getattr(obj, "branch", None)
        if not branch:
            return None
        for field_name in ("code", "branch_code"):
            if hasattr(branch, field_name):
                return getattr(branch, field_name)
        return None

    def get_branch_name(self, obj):
        branch = getattr(obj, "branch", None)
        return getattr(branch, "name", None) if branch else None

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["course_code"] = data.pop("course_code_display", None)
        data["branch_code"] = data.pop("branch_code_display", None)
        return data

    def validate(self, attrs):
        course_code = (self.initial_data.get("course_code") or "").strip()
        branch_code = (self.initial_data.get("branch_code") or "").strip()

        if course_code:
            course = _lookup_course_by_code(course_code)
            if not course:
                raise serializers.ValidationError(
                    {"course_code": f"No course found with code '{course_code}'."}
                )
            attrs["course"] = course
        elif not attrs.get("course") and self.instance is None:
            raise serializers.ValidationError(
                {"course": "Select a course or provide a valid course_code."}
            )

        if branch_code:
            branch = _lookup_branch_by_code(branch_code)
            if not branch:
                raise serializers.ValidationError(
                    {"branch_code": f"No branch found with code '{branch_code}'."}
                )
            attrs["branch"] = branch
        elif not attrs.get("branch") and self.instance is None:
            raise serializers.ValidationError(
                {"branch": "Select a branch or provide a valid branch_code."}
            )

        applicant_name = (
            attrs.get("applicant_name")
            or self.initial_data.get("name")
            or ""
        ).strip()
        if not applicant_name and self.instance is None:
            raise serializers.ValidationError(
                {"applicant_name": "This field is required."}
            )
        if applicant_name:
            attrs["applicant_name"] = applicant_name

        return attrs

    def create(self, validated_data):
        validated_data.pop("course_code", None)
        validated_data.pop("branch_code", None)
        request = self.context.get("request")
        if request and request.user and request.user.is_authenticated:
            validated_data.setdefault("created_by", request.user)
        return super().create(validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("course_code", None)
        validated_data.pop("branch_code", None)
        return super().update(instance, validated_data)
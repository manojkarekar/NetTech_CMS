
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction

from rest_framework import serializers

from backend.apps.students.models import Student
from backend.apps.accounts.models import Role, UserBranchRole
from backend.apps.accounts.services import DEFAULT_ROLE_PASSWORDS, send_welcome_email
from backend.apps.branches.models import Branch

from backend.apps.students.models import (
    StudentCourseProgress,
    StudentAssessmentResult,
)
User = get_user_model()



class StudentCourseProgressSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(
        source="course.name",
        read_only=True,
    )

    class Meta:
        model = StudentCourseProgress
        fields = [
            "id",
            "course",
            "course_name",
            "completion_percentage",
            "assignment_average",
            "exam_average",
            "updated_at",
        ]


class StudentAssessmentResultSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(
        source="course.name",
        read_only=True,
    )

    score_percentage = serializers.SerializerMethodField()

    class Meta:
        model = StudentAssessmentResult
        fields = [
            "id",
            "title",
            "course",
            "course_name",
            "assessment_type",
            "score",
            "max_score",
            "score_percentage",
            "is_published",
            "created_at",
        ]

    def get_score_percentage(self, obj):
        if obj.max_score == 0:
            return 0

        return round((float(obj.score) / float(obj.max_score)) * 100, 2)



class StudentSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        required=False,
        trim_whitespace=False,
    )

    branch_id = serializers.PrimaryKeyRelatedField(
        queryset=Branch.objects.filter(status="ACTIVE"),
        source="branch",
        write_only=True,
        required=False,
    )

    branch_name = serializers.CharField(
        source="branch.name",
        read_only=True,
    )

    student_class = serializers.CharField(
        max_length=50,
        required=False,
        allow_blank=True,
        default="",
    )

    course_code = serializers.CharField(
        max_length=50,
        required=False,
        allow_blank=True,
        write_only=True,
    )

    class Meta:
        model = Student

        fields = [
            "id",
            "password",
            "name",
            "student_class",
            "course_code",
            "section",
            "email",
            "phone",
            "percentage",
            "status",
            "branch_id",
            "branch_name",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]

    # -------------------------------------------------
    # Validate email
    # -------------------------------------------------

    def validate_email(self, value):

        if User.objects.filter(email__iexact=value).exists():

            student = getattr(self, "instance", None)

            if not student or student.email.lower() != value.lower():
                raise serializers.ValidationError(
                    "This email is already registered."
                )

        if Student.objects.filter(email__iexact=value).exists():

            student = getattr(self, "instance", None)

            if not student or student.email.lower() != value.lower():
                raise serializers.ValidationError(
                    "A student with this email already exists."
                )

        return value

    # -------------------------------------------------
    # Validate password
    # -------------------------------------------------

    def validate_password(self, value):

        validate_password(value)

        return value

    # -------------------------------------------------
    # Create student + user + role
    # -------------------------------------------------

    @transaction.atomic
    def create(self, validated_data):

        password = validated_data.pop("password", None) or DEFAULT_ROLE_PASSWORDS.get(
            Role.Code.STUDENT, "student@123"
        )
        course_code = validated_data.pop("course_code", "").strip()
        if not validated_data.get("student_class") and course_code:
            validated_data["student_class"] = course_code

        branch = validated_data.pop("branch")

        name = validated_data["name"]
        email = validated_data["email"]
        phone = validated_data["phone"]

        # Create login account
        user = User.objects.create_user(
            email=email,
            password=password,
            full_name=name,
            phone=phone,
        )

        # Get or create active Student role
        role, _ = Role.objects.get_or_create(
            code=Role.Code.STUDENT,
            defaults={"name": "Student", "is_active": True},
        )

        # Create student profile linked to User
        student = Student.objects.create(
            user=user,
            branch=branch,
            **validated_data,
        )

        # Assign role and branch
        UserBranchRole.objects.create(
            user=user,
            branch=branch,
            role=role,
            is_active=True,
        )

        transaction.on_commit(
            lambda: send_welcome_email(
                user=user,
                role=role,
                branch=branch,
                default_password=password,
            )
        )

        return student

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["course_code"] = instance.student_class
        return data

    # -------------------------------------------------
    # Update student
    # -------------------------------------------------

    @transaction.atomic
    def update(self, instance, validated_data):

        password = validated_data.pop("password", None)
        course_code = validated_data.pop("course_code", "").strip()
        if not validated_data.get("student_class") and course_code:
            validated_data["student_class"] = course_code

        branch = validated_data.pop("branch", None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if branch:
            instance.branch = branch

        instance.save()

        # Update linked login account if password supplied
        if password and instance.user:

            validate_password(password, user=instance.user)

            instance.user.set_password(password)

            instance.user.save(
                update_fields=["password"]
            )

        # Keep User details synchronized
        if instance.user:

            instance.user.full_name = instance.name
            instance.user.email = instance.email
            instance.user.phone = instance.phone

            instance.user.save(
                update_fields=[
                    "full_name",
                    "email",
                    "phone",
                ]
            )

        return instance

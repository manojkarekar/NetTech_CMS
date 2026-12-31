from django.db.models import Q
from rest_framework import generics
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import BasePermission, IsAuthenticated

from backend.apps.accounts.models import UserBranchRole
from backend.apps.examinations.models import Examination, StudentExamination
from backend.apps.examinations.serializers import (
    ExaminationSerializer,
    StudentExaminationSerializer,
)


def _active_role_codes(user, branch_ids=None):
    if not user or not user.is_authenticated:
        return set()
    qs = UserBranchRole.objects.filter(
        user=user,
        is_active=True,
        role__is_active=True,
    )
    if branch_ids is not None:
        qs = qs.filter(branch_id__in=branch_ids)
    return set(qs.values_list("role__code", flat=True))


def _user_branch_ids(user, role_codes=None):
    if not user or not user.is_authenticated:
        return set()
    qs = UserBranchRole.objects.filter(
        user=user,
        is_active=True,
        role__is_active=True,
    )
    if role_codes:
        qs = qs.filter(role__code__in=role_codes)
    return set(qs.values_list("branch_id", flat=True))


def is_super_admin(user):
    if not user or not user.is_authenticated:
        return False
    if user.is_superuser:
        return True
    codes = {c.upper() for c in _active_role_codes(user)}
    return bool(codes & {"SUPER_ADMIN", "SUPERADMIN", "SUPER ADMINISTRATOR"})


def is_trainer(user):
    if not user or not user.is_authenticated:
        return False
    codes = {c.upper() for c in _active_role_codes(user)}
    return "TRAINER" in codes


class IsSuperAdmin(BasePermission):
    def has_permission(self, request, view):
        return is_super_admin(request.user)


class CanManageExaminations(BasePermission):
    """
    - Super Admins: full access to batch examinations.
    - Trainers: can list/retrieve exams in their assigned branches and create exams.
    """

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if is_super_admin(user):
            return True
        if request.method in ("GET", "HEAD", "OPTIONS", "POST"):
            return is_trainer(user)
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if is_super_admin(user):
            return True
        if request.method in ("GET", "HEAD", "OPTIONS") and is_trainer(user):
            trainer_branches = _user_branch_ids(user, {"TRAINER"})
            return obj.batch_id in trainer_branches
        return False


class MyExaminationsView(generics.ListAPIView):
    serializer_class = StudentExaminationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if is_super_admin(self.request.user):
            return (
                StudentExamination.objects.select_related(
                    "student", "course", "examination"
                )
                .order_by("exam_date", "start_time")
            )
        return (
            StudentExamination.objects.filter(student__user=self.request.user)
            .select_related("student", "course", "examination")
            .order_by("exam_date", "start_time")
        )


class ExaminationListCreateView(generics.ListCreateAPIView):
    serializer_class = ExaminationSerializer
    permission_classes = [CanManageExaminations]

    def get_queryset(self):
        user = self.request.user
        qs = Examination.objects.select_related("batch", "course", "created_by")

        batch_id = self.request.query_params.get("batch", "").strip()
        status_param = self.request.query_params.get("status", "").strip()
        search = self.request.query_params.get("search", "").strip()

        if batch_id:
            qs = qs.filter(batch_id=batch_id)
        if status_param and status_param.upper() != "ALL":
            qs = qs.filter(status__iexact=status_param)
        if search:
            qs = qs.filter(
                Q(title__icontains=search)
                | Q(batch__name__icontains=search)
                | Q(course__name__icontains=search)
            )

        if is_super_admin(user):
            return qs

        trainer_branches = _user_branch_ids(user, {"TRAINER"})
        return qs.filter(batch_id__in=trainer_branches)

    def perform_create(self, serializer):
        user = self.request.user
        batch = serializer.validated_data.get("batch")

        if not is_super_admin(user):
            trainer_branches = _user_branch_ids(user, {"TRAINER"})
            if batch is None or batch.branch_id not in trainer_branches:
                raise PermissionDenied(
                    "You can only create exams for batches in your assigned branch."
                )

        serializer.save(created_by=user)


class ExaminationDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ExaminationSerializer
    permission_classes = [CanManageExaminations]

    def get_queryset(self):
        user = self.request.user
        qs = Examination.objects.select_related("batch", "course", "created_by")
        if is_super_admin(user):
            return qs
        trainer_branches = _user_branch_ids(user, {"TRAINER"})
        return qs.filter(batch_id__in=trainer_branches)


class StudentExaminationListView(generics.ListAPIView):
    """Read-only Super Admin list of student examination results."""

    serializer_class = StudentExaminationSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        qs = StudentExamination.objects.select_related(
            "student", "course", "examination"
        )

        search = self.request.query_params.get("search", "").strip()
        status_param = self.request.query_params.get("status", "").strip()
        course_id = self.request.query_params.get("course", "").strip()

        if search:
            qs = qs.filter(
                Q(title__icontains=search)
                | Q(student__name__icontains=search)
                | Q(course__name__icontains=search)
            )
        if status_param and status_param.upper() != "ALL":
            qs = qs.filter(status__iexact=status_param)
        if course_id:
            qs = qs.filter(course_id=course_id)

        return qs.order_by("exam_date", "start_time")


class StudentExaminationDetailView(generics.RetrieveAPIView):
    """Read-only Super Admin detail view for a single student examination result."""

    serializer_class = StudentExaminationSerializer
    permission_classes = [IsSuperAdmin]

    def get_queryset(self):
        return StudentExamination.objects.select_related(
            "student", "course", "examination"
        )
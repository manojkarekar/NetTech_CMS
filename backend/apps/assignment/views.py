
from django.utils import timezone

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied, NotFound

from backend.apps.assignment.models import (
    Assignment,
    AssignmentSubmission,
)

from backend.apps.assignment.serializers import (
    AssignmentSerializer,
    AssignmentSubmissionSerializer,
    TrainerSubmissionReviewSerializer,
)

from backend.apps.students.models import Student
from backend.apps.accounts.models import UserBranchRole


# -------------------------------------------------
# ROLE HELPERS
# -------------------------------------------------

def is_trainer(user):
    if user.is_staff or user.is_superuser:
        return True

    return UserBranchRole.objects.filter(
        user=user,
        is_active=True,
        role__code__in=[
            "TRAINER",
            "ADMIN",
            "BRANCH_MANAGER",
        ],
    ).exists()


def get_student(user):
    student = Student.objects.filter(
        user=user,
        status="ACTIVE",
    ).first()

    if not student:
        raise NotFound(
            "Student profile not found for this account."
        )

    return student


# -------------------------------------------------
# TRAINER: CREATE AND LIST ASSIGNMENTS
# -------------------------------------------------

class TrainerAssignmentListCreateView(
    generics.ListCreateAPIView
):
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if not is_trainer(self.request.user):
            raise PermissionDenied(
                "Only trainers can access this endpoint."
            )

        return Assignment.objects.select_related(
            "course",
            "created_by",
        ).all()

    def perform_create(self, serializer):
        if not is_trainer(self.request.user):
            raise PermissionDenied(
                "Only trainers can create assignments."
            )

        serializer.save(
            created_by=self.request.user
        )


# -------------------------------------------------
# TRAINER: UPDATE AND DELETE ASSIGNMENT
# -------------------------------------------------

class TrainerAssignmentDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if not is_trainer(self.request.user):
            raise PermissionDenied(
                "Only trainers can manage assignments."
            )

        return Assignment.objects.select_related(
            "course",
            "created_by",
        ).all()


# -------------------------------------------------
# STUDENT: READ ACTIVE ASSIGNMENTS
# -------------------------------------------------

class StudentAssignmentListView(
    generics.ListAPIView
):
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        student = get_student(self.request.user)

        return Assignment.objects.filter(
            status=Assignment.Status.ACTIVE,
        ).select_related(
            "course",
            "created_by",
        ).order_by("-created_at")


# -------------------------------------------------
# STUDENT: SUBMIT ASSIGNMENT
# -------------------------------------------------

class StudentAssignmentSubmitView(
    generics.CreateAPIView
):
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        student = get_student(self.request.user)

        assignment_id = self.request.data.get(
            "assignment"
        )

        assignment = Assignment.objects.filter(
            id=assignment_id,
            status=Assignment.Status.ACTIVE,
        ).first()

        if not assignment:
            raise NotFound(
                "Assignment not found or inactive."
            )

        if assignment.due_date < timezone.now():
            raise PermissionDenied(
                "Assignment submission deadline has passed."
            )

        existing = AssignmentSubmission.objects.filter(
            assignment=assignment,
            student=student,
        ).exists()

        if existing:
            raise PermissionDenied(
                "You have already submitted this assignment."
            )

        serializer.save(
            assignment=assignment,
            student=student,
        )


# -------------------------------------------------
# STUDENT: VIEW OWN SUBMISSION STATUS
# -------------------------------------------------

class MyAssignmentSubmissionsView(
    generics.ListAPIView
):
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        student = get_student(self.request.user)

        return AssignmentSubmission.objects.filter(
            student=student,
        ).select_related(
            "assignment",
            "student",
        )


# -------------------------------------------------
# TRAINER: VIEW ALL SUBMISSIONS
# -------------------------------------------------

class TrainerAssignmentSubmissionsView(
    generics.ListAPIView
):
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if not is_trainer(self.request.user):
            raise PermissionDenied(
                "Only trainers can view submissions."
            )

        assignment_id = self.kwargs["assignment_id"]

        return AssignmentSubmission.objects.filter(
            assignment_id=assignment_id,
        ).select_related(
            "assignment",
            "student",
        )


# -------------------------------------------------
# TRAINER: REVIEW SUBMISSION
# -------------------------------------------------

class TrainerSubmissionReviewView(
    generics.UpdateAPIView
):
    serializer_class = TrainerSubmissionReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if not is_trainer(self.request.user):
            raise PermissionDenied(
                "Only trainers can review submissions."
            )

        return AssignmentSubmission.objects.all()

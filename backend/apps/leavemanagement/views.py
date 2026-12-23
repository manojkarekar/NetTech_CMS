from django.utils import timezone
from django.db.models import Q

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.apps.leavemanagement.models import LeaveRequest
from backend.apps.leavemanagement.serializers import (
    LeaveRequestSerializer,
)
from backend.apps.students.models import Student


# ----------------------------------------
# GET ACTIVE USER ROLES
# ----------------------------------------

def get_user_roles(user):

    today = timezone.localdate()

    return list(
        user.user_branch_roles.filter(
            is_active=True,
            role__is_active=True,
        )
        .filter(
            Q(active_from__isnull=True)
            | Q(active_from__lte=today)
        )
        .filter(
            Q(active_to__isnull=True)
            | Q(active_to__gte=today)
        )
        .values_list(
            "role__code",
            flat=True,
        )
    )


def get_student(user):

    return Student.objects.filter(
        user=user,
        status="ACTIVE",
    ).first()


# ----------------------------------------
# LEAVE REQUEST LIST + CREATE
# ----------------------------------------

class LeaveRequestListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = LeaveRequestSerializer

    permission_classes = [
        IsAuthenticated,
    ]

    def get_queryset(self):

        user = self.request.user

        roles = get_user_roles(user)

        queryset = LeaveRequest.objects.select_related(
            "student",
            "student__user",
            "trainer",
        )

        # STUDENT
        if "STUDENT" in roles:

            student = get_student(user)

            if not student:
                return LeaveRequest.objects.none()

            return queryset.filter(
                student=student,
            )

        # TRAINER
        if "TRAINER" in roles:

            return queryset.filter(
                status="PENDING",
            )

        return LeaveRequest.objects.none()

    def create(self, request, *args, **kwargs):

        roles = get_user_roles(request.user)

        if "STUDENT" not in roles:

            return Response(
                {
                    "detail": (
                        "Only students can submit leave requests."
                    )
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        student = get_student(request.user)

        if not student:

            return Response(
                {
                    "detail": "Active student profile not found."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = self.get_serializer(
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True,
        )

        serializer.save(
            student=student,
        )

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )


# ----------------------------------------
# LEAVE REQUEST DETAIL
# ----------------------------------------

class LeaveRequestDetailView(APIView):

    permission_classes = [
        IsAuthenticated,
    ]

    def get(self, request, pk):

        leave = LeaveRequest.objects.select_related(
            "student",
            "student__user",
            "trainer",
        ).filter(
            pk=pk,
        ).first()

        if not leave:

            return Response(
                {
                    "detail": "Leave request not found."
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        roles = get_user_roles(request.user)

        if "STUDENT" in roles:

            student = get_student(request.user)

            if (
                not student
                or leave.student_id != student.id
            ):

                return Response(
                    {
                        "detail": "Permission denied."
                    },
                    status=status.HTTP_403_FORBIDDEN,
                )

        elif "TRAINER" not in roles:

            return Response(
                {
                    "detail": "Permission denied."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = LeaveRequestSerializer(
            leave,
        )

        return Response(
            serializer.data,
        status=status.HTTP_200_OK,
        )


# ----------------------------------------
# LEAVE REQUEST ACTIONS
# CANCEL / APPROVE / REJECT
# ----------------------------------------

class LeaveRequestActionView(APIView):

    permission_classes = [
        IsAuthenticated,
    ]

    def post(self, request, pk, action):

        leave = LeaveRequest.objects.filter(
            pk=pk,
        ).first()

        if not leave:

            return Response(
                {
                    "detail": "Leave request not found."
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        roles = get_user_roles(request.user)

        # --------------------------------
        # STUDENT CANCEL
        # --------------------------------

        if action == "cancel":

            if "STUDENT" not in roles:

                return Response(
                    {
                        "detail": (
                            "Only students can cancel leave."
                        )
                    },
                    status=status.HTTP_403_FORBIDDEN,
                )

            student = get_student(request.user)

            if (
                not student
                or leave.student_id != student.id
            ):

                return Response(
                    {
                        "detail": (
                            "You cannot cancel this request."
                        )
                    },
                    status=status.HTTP_403_FORBIDDEN,
                )

            if leave.status != "PENDING":

                return Response(
                    {
                        "detail": (
                            "Only pending leave requests "
                            "can be cancelled."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            leave.status = "CANCELLED"

            leave.save(
                update_fields=[
                    "status",
                    "updated_at",
                ]
            )

            return Response(
                {
                    "detail": (
                        "Leave request cancelled successfully."
                    ),
                    "status": leave.status,
                },
                status=status.HTTP_200_OK,
            )

        # --------------------------------
        # TRAINER APPROVE / REJECT
        # --------------------------------

        if action in ["approve", "reject"]:

            if "TRAINER" not in roles:

                return Response(
                    {
                        "detail": (
                            "Only trainers can review leave requests."
                        )
                    },
                    status=status.HTTP_403_FORBIDDEN,
                )

            if leave.status != "PENDING":

                return Response(
                    {
                        "detail": (
                            "Only pending leave requests "
                            "can be reviewed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            remark = request.data.get(
                "trainer_remark",
                "",
            )

            leave.status = (
                "APPROVED"
                if action == "approve"
                else "REJECTED"
            )

            leave.trainer = request.user

            leave.trainer_remark = remark

            leave.reviewed_at = timezone.now()

            leave.save(
                update_fields=[
                    "status",
                    "trainer",
                    "trainer_remark",
                    "reviewed_at",
                    "updated_at",
                ]
            )

            return Response(
                {
                    "detail": (
                        "Leave request approved successfully."
                        if action == "approve"
                        else "Leave request rejected successfully."
                    ),
                    "status": leave.status,
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            {
                "detail": "Invalid action."
            },
            status=status.HTTP_400_BAD_REQUEST,
        )
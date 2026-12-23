
import uuid

from django.db import transaction

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import NotFound
from rest_framework.views import APIView
from rest_framework.response import Response

from backend.apps.fees.models import StudentFee
from backend.apps.fees.serializers import (
    StudentFeeSerializer,
    StudentPaymentCreateSerializer,
)
from backend.apps.students.models import Student


def get_active_student_fee_account(user):

    student = Student.objects.filter(
        user=user,
        status="ACTIVE",
    ).first()

    if not student:
        raise NotFound(
            "Active student profile not found."
        )

    fee_account = StudentFee.objects.filter(
        student=student,
    ).first()

    if not fee_account:
        raise NotFound(
            "Fee account not found. Please contact the institute."
        )

    return fee_account


class StudentFeesView(generics.RetrieveAPIView):

    serializer_class = StudentFeeSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):

        return get_active_student_fee_account(
            self.request.user
        )


class StudentPaymentSubmitView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        fee_account = get_active_student_fee_account(
            request.user
        )

        serializer = StudentPaymentCreateSerializer(
            data=request.data,
            context={
                "fee_account": fee_account,
            },
        )

        serializer.is_valid(raise_exception=True)

        with transaction.atomic():

            payment = serializer.save(
                fee_account=fee_account,
                receipt_number=(
                    f"FEE-{uuid.uuid4().hex[:12].upper()}"
                ),
                status="PENDING",
            )

        return Response(
            {
                "message": (
                    "Payment submitted successfully. "
                    "Waiting for institute verification."
                ),
                "payment": {
                    "id": payment.id,
                    "receipt": payment.receipt_number,
                    "amount": payment.amount,
                    "payment_date": payment.payment_date,
                    "payment_method": payment.payment_method,
                    "transaction_reference": getattr(
                        payment,
                        "transaction_reference",
                        None,
                    ),
                    "status": payment.status,
                },
            },
            status=status.HTTP_201_CREATED,
        )

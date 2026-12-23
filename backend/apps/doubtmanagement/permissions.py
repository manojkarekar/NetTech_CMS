
from rest_framework.permissions import BasePermission


class IsTrainer(BasePermission):

    def has_permission(self, request, view):

        return (
            request.user.is_authenticated
            and (
                request.user.is_staff
                or request.user.groups.filter(
                    name="Trainer"
                ).exists()
            )
        )


class IsStudent(BasePermission):

    def has_permission(self, request, view):

        return (
            request.user.is_authenticated
            and not request.user.is_staff
            and not request.user.groups.filter(
                name="Trainer"
            ).exists()
        )

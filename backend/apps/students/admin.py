from django.contrib import admin
from backend.apps.students.models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "email",
        "student_class",
        "section",
        "branch",
        "status",
    )

    search_fields = (
        "name",
        "email",
        "phone",
    )

    list_filter = (
        "status",
        "branch",
        "student_class",
    )

    ordering = ("name",)
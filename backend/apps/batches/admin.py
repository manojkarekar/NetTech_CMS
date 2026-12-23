
from django.contrib import admin

from backend.apps.batches.models import Batch, BatchStudent


class BatchStudentInline(admin.TabularInline):
    model = BatchStudent
    extra = 1
    autocomplete_fields = ["student"]


@admin.register(Batch)
class BatchAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "code",
        "course",
        "branch",
        "instructor",
        "start_date",
        "end_date",
        "status",
    )

    list_filter = (
        "status",
        "branch",
        "course",
    )

    search_fields = (
        "name",
        "code",
        "instructor",
    )

    inlines = [BatchStudentInline]


@admin.register(BatchStudent)
class BatchStudentAdmin(admin.ModelAdmin):
    list_display = (
        "student",
        "batch",
        "is_active",
        "enrolled_at",
    )

    list_filter = (
        "is_active",
        "batch",
    )

    search_fields = (
        "student__name",
        "student__email",
        "batch__name",
    )

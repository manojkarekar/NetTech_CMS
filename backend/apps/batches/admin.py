from django.contrib import admin

from backend.apps.batches.models import Batch


@admin.register(Batch)
class BatchAdmin(admin.ModelAdmin):
    list_display = (
        "code",
        "name",
        "course",
        "branch",
        "trainer",
        "start_time",
        "end_time",
        "capacity",
        "status",
    )
    list_filter = (
        "status",
        "branch",
        "course",
    )
    search_fields = (
        "code",
        "name",
        "course__name",
        "branch__code",
        "branch__name",
        "trainer__email",
    )
    ordering = ("-id",)
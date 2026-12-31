from django.db import transaction
from django.db.models import Max

from .models import Course


def generate_next_course_code() -> str:
    last_code = (
        Course.objects.filter(code__startswith="CRS-")
        .aggregate(max_code=Max("code"))["max_code"]
    )
    if not last_code:
        return "CRS-101"

    try:
        next_num = int(last_code.split("-")[1]) + 1
    except (IndexError, ValueError):
        next_num = 101

    return f"CRS-{next_num}"


def list_courses(*, search: str = "", status: str = "All", category: str = "All"):
    queryset = Course.objects.all()

    if search:
        term = search.strip()
        queryset = queryset.filter(
            name__icontains=term
        ) | queryset.filter(
            code__icontains=term
        ) | queryset.filter(
            category__icontains=term
        )

    if status and status != "All":
        queryset = queryset.filter(status__iexact=status)

    if category and category != "All":
        queryset = queryset.filter(category__iexact=category)

    return queryset.order_by("-id")


@transaction.atomic
def create_course(validated_data: dict) -> Course:
    data = dict(validated_data)
    if not data.get("code"):
        data["code"] = generate_next_course_code()
    return Course.objects.create(**data)


@transaction.atomic
def update_course(course: Course, validated_data: dict) -> Course:
    for field, value in validated_data.items():
        if field == "code" and not value:
            continue
        setattr(course, field, value)
    course.save()
    return course


def delete_course(course: Course) -> None:
    course.delete()
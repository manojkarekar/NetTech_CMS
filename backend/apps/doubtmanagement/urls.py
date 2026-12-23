from django.urls import path

from backend.apps.doubtmanagement.views import (
    TrainerDoubtListCreateView,
    TrainerDoubtDetailView,
    StudentDoubtListView,
    StudentDoubtCreateView,
    StudentDoubtDetailView,
)

urlpatterns = [

    # Trainer
    path(
        "trainer/",
        TrainerDoubtListCreateView.as_view(),
        name="trainer-doubt-list-create",
    ),

    path(
        "trainer/<int:pk>/",
        TrainerDoubtDetailView.as_view(),
        name="trainer-doubt-detail",
    ),

    # Student
    path(
        "student/",
        StudentDoubtListView.as_view(),
        name="student-doubt-list",
    ),

    path(
        "student/create/",
        StudentDoubtCreateView.as_view(),
        name="student-doubt-create",
    ),

    path(
        "student/<int:pk>/",
        StudentDoubtDetailView.as_view(),
        name="student-doubt-detail",
    ),
]
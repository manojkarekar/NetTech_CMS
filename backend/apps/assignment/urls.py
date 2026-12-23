
from django.urls import path

from backend.apps.assignment.views import (
    TrainerAssignmentListCreateView,
    TrainerAssignmentDetailView,
    StudentAssignmentListView,
    StudentAssignmentSubmitView,
    MyAssignmentSubmissionsView,
    TrainerAssignmentSubmissionsView,
    TrainerSubmissionReviewView,
)

urlpatterns = [

    # Trainer: create and list assignments
    path(
        "trainer/",
        TrainerAssignmentListCreateView.as_view(),
        name="trainer-assignment-list-create",
    ),

    # Trainer: update or delete assignment
    path(
        "trainer/<int:pk>/",
        TrainerAssignmentDetailView.as_view(),
        name="trainer-assignment-detail",
    ),

    # Trainer: view student submissions
    path(
        "trainer/<int:assignment_id>/submissions/",
        TrainerAssignmentSubmissionsView.as_view(),
        name="trainer-assignment-submissions",
    ),

    # Trainer: grade and review submission
    path(
        "trainer/submissions/<int:pk>/review/",
        TrainerSubmissionReviewView.as_view(),
        name="trainer-submission-review",
    ),

    # Student: read assignments
    path(
        "student/",
        StudentAssignmentListView.as_view(),
        name="student-assignment-list",
    ),

    # Student: submit assignment
    path(
        "student/submit/",
        StudentAssignmentSubmitView.as_view(),
        name="student-assignment-submit",
    ),

    # Student: view own submission status
    path(
        "student/my-submissions/",
        MyAssignmentSubmissionsView.as_view(),
        name="my-assignment-submissions",
    ),
]

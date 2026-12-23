from django.urls import path

from backend.apps.notifications.views import (
    StudentNotificationsView,
    MarkNotificationReadView,
    MarkAllNotificationsReadView,
    NotificationUnreadCountView,
)

urlpatterns = [

    path(
        "student/",
        StudentNotificationsView.as_view(),
        name="student-notifications"
    ),

    path(
        "student/unread-count/",
        NotificationUnreadCountView.as_view(),
        name="notification-unread-count"
    ),

    path(
        "student/mark-all-read/",
        MarkAllNotificationsReadView.as_view(),
        name="mark-all-notifications-read"
    ),

    path(
        "student/<int:notification_id>/read/",
        MarkNotificationReadView.as_view(),
        name="mark-notification-read"
    ),
]
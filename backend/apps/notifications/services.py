from backend.apps.notifications.models import Notification


def create_notification(
    recipient,
    notification_type,
    title,
    message,
    related_url=None,
    extra_data=None,
):
    return Notification.objects.create(
        recipient=recipient,
        notification_type=notification_type,
        title=title,
        message=message,
        related_url=related_url,
        extra_data=extra_data or {},
    )
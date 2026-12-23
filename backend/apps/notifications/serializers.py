from rest_framework import serializers

from backend.apps.notifications.models import Notification


class NotificationSerializer(serializers.ModelSerializer):

    time = serializers.SerializerMethodField()

    class Meta:
        model = Notification

        fields = [
            "id",
            "notification_type",
            "title",
            "message",
            "related_url",
            "extra_data",
            "is_read",
            "created_at",
            "time",
        ]

        read_only_fields = fields

    def get_time(self, obj):
        from django.utils import timezone

        now = timezone.now()
        difference = now - obj.created_at

        if difference.days > 0:
            if difference.days == 1:
                return "Yesterday"

            return f"{difference.days} days ago"

        seconds = difference.seconds

        if seconds < 60:
            return "Just now"

        minutes = seconds // 60

        if minutes < 60:
            return f"{minutes} minutes ago"

        hours = minutes // 60

        if hours == 1:
            return "1 hour ago"

        return f"{hours} hours ago"
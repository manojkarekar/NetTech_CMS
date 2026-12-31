from django.apps import AppConfig


class settingsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "backend.apps.settings"
    label = "settings"  # Optional: avoids any label clash with Django's built-in settings
from django.urls import path

from backend.apps.settings.views import (
    ChangePasswordView,
    OrganizationSettingsView,
    ProfileSettingsView,
    SettingsOverviewView,
    UserPreferenceView,
)

urlpatterns = [
    path("", SettingsOverviewView.as_view(), name="settings-overview"),
    path("profile/", ProfileSettingsView.as_view(), name="settings-profile"),
    path(
        "organization/",
        OrganizationSettingsView.as_view(),
        name="settings-organization",
    ),
    path("preferences/", UserPreferenceView.as_view(), name="settings-preferences"),
    path(
        "change-password/",
        ChangePasswordView.as_view(),
        name="settings-change-password",
    ),
]
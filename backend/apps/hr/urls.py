from django.urls import path

from .views import HRCreateView, HRListView

urlpatterns = [
    path("", HRListView.as_view(), name="hr-list"),
    path("create/", HRCreateView.as_view(), name="hr-create"),
]
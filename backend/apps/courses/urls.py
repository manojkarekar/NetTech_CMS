from django.urls import path
from backend.apps.courses.views import MyCoursesView

urlpatterns = [
    path("my-courses/", MyCoursesView.as_view(), name="my-courses"),
]

from django.contrib import admin
from django.urls import include, path

from backend.apps.common.views import api_home

urlpatterns = [
    path("", api_home, name="api-home"),
    path("api/v1/", api_home, name="api-v1-home"),

    # Authentication
    path(
        "api/v1/auth/",
        include("backend.apps.accounts.urls"),
    ),

    # Branch management
    path(
        "api/v1/branches/",
        include("backend.apps.branches.urls"),
    ),

    # Students and student academic progress
    path(
        "api/v1/students/",
        include("backend.apps.students.urls"),
    ),

    # Courses
    path(
        "api/v1/courses/",
        include("backend.apps.courses.urls"),
    ),

    # Batches
    path(
        "api/v1/batches/",
        include("backend.apps.batches.urls"),
    ),

    # Attendance
    path(
        "api/v1/attendance/",
        include("backend.apps.attendance.urls"),
    ),
    
    path(
    "api/v1/examinations/",
    include("backend.apps.examinations.urls"),
    ),
    
    path(
    "api/v1/study-materials/",
    include("backend.apps.studymaterials.urls"),
    ),
    
    path(
    "api/v1/assignments/",
    include("backend.apps.assignment.urls"),
    ),
    
    path(
    "api/v1/doubtmanagement/",
    include("backend.apps.doubtmanagement.urls"),
    ),
    
    path(
    "api/v1/leavemanagement/",
    include("backend.apps.leavemanagement.urls"),
    ),
    
    path(
    "api/v1/fees/",
    include("backend.apps.fees.urls"),
    ),
    
    path(
    "api/v1/certificates/",
    include("backend.apps.certificates.urls"),
    ),
    
    path(
    "api/v1/notifications/",
    include("backend.apps.notifications.urls")
    ),
    
    # Django admin
    path("admin/", admin.site.urls),
]

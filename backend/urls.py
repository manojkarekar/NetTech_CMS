from django.contrib import admin
from django.urls import include, path

from backend.apps.common.views import api_home

urlpatterns = [
    path("", api_home, name="api-home"),
    path("api/v1/", api_home, name="api-v1-home"),

    # Authentication
    path("api/v1/auth/", include("backend.apps.accounts.urls")),

    # Branch management
    path("api/v1/branches/", include("backend.apps.branches.urls")),

    # HR Management
    path("api/v1/hr/", include("backend.apps.hr.urls")),

    # Students
    path("api/v1/students/", include("backend.apps.students.urls")),

    # Courses
    path("api/v1/courses/", include("backend.apps.courses.urls")),

    # Batches
    path("api/v1/batches/", include("backend.apps.batches.urls")),

    # Attendance
    path("api/v1/attendance/", include("backend.apps.attendance.urls")),

    # Examinations
    path("api/v1/examinations/", include("backend.apps.examinations.urls")),

    # Study Materials
    path("api/v1/study-materials/", include("backend.apps.studymaterials.urls")),

    # Assignments
    path("api/v1/assignments/", include("backend.apps.assignment.urls")),

    # Doubt Management
    path("api/v1/doubtmanagement/", include("backend.apps.doubtmanagement.urls")),

    # Leave Management
    path("api/v1/leavemanagement/", include("backend.apps.leavemanagement.urls")),

    # Fees
    path("api/v1/fees/", include("backend.apps.fees.urls")),

    # Reports
    path("api/v1/reports/", include("backend.apps.reports.urls")),

    # Certificates
    path("api/v1/certificates/", include("backend.apps.certificates.urls")),

    # Notifications
    path("api/v1/notifications/", include("backend.apps.notifications.urls")),

    # Trainers
    path("api/v1/trainers/", include("backend.apps.trainers.urls")),

    # admissions
    path("api/v1/admissions/", include("backend.apps.admissions.urls")),

    # leads
    path("api/v1/leads/", include("backend.apps.leads.urls")),

    # academics progress
    path("api/v1/academic-progress/", include("backend.apps.progress.urls")),
    
    # Settings
    path("api/v1/settings/", include("backend.apps.settings.urls")),

    # Django admin
    path("admin/", admin.site.urls),
]
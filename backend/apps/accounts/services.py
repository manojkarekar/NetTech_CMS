from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.db import transaction
from django.db.models import Q
from django.template.loader import render_to_string
from django.utils import timezone
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode

from backend.apps.accounts.models import Role, UserBranchRole

User = get_user_model()

DEFAULT_ROLE_PASSWORDS = {
    Role.Code.SUPER_ADMIN: "admin@123",
    Role.Code.BRANCH_MANAGER: "manager@123",
    Role.Code.HR: "hr@123",
    Role.Code.SALES: "sales@123",
    Role.Code.TRAINER: "trainer@123",
    Role.Code.STUDENT: "student@123",
    Role.Code.EMPLOYEE: "employee@123",
}


def get_active_branch_roles(user):
    """Return active UserBranchRole assignments for a user within their valid date window."""
    if not user or not user.is_authenticated:
        return user.user_branch_roles.none() if user else None

    today = timezone.localdate()
    return (
        user.user_branch_roles.filter(
            is_active=True,
            role__is_active=True,
        )
        .filter(Q(branch__isnull=True) | Q(branch__status="ACTIVE"))
        .filter(Q(active_from__isnull=True) | Q(active_from__lte=today))
        .filter(Q(active_to__isnull=True) | Q(active_to__gte=today))
        .select_related("branch", "role")
        .prefetch_related("role__permissions")
    )


def build_reset_link(user):
    """Generate a frontend password reset / creation link for a user."""
    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)
    frontend_url = getattr(settings, "FRONTEND_URL", "http://localhost:5173").rstrip("/")
    return f"{frontend_url}/reset-password?uid={uid}&token={token}"


def send_forgot_password_email(user):
    """Send a branded HTML + plain-text password reset email to the user."""
    reset_link = build_reset_link(user)
    context = {
        "full_name": user.full_name or user.email,
        "email": user.email,
        "reset_link": reset_link,
    }
    html_message = render_to_string("emails/forgot_password.html", context)
    plain_message = (
        f"Hello {context['full_name']},\n\n"
        "We received a request to reset your Nettech India CMS password.\n"
        f"Click the link below to create a new password:\n\n{reset_link}\n\n"
        "If you did not request this, you can safely ignore this email."
    )
    send_mail(
        subject="Nettech India CMS - Create a New Password",
        message=plain_message,
        from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "noreply@nettechindia.in"),
        recipient_list=[user.email],
        html_message=html_message,
        fail_silently=False,
    )


def send_welcome_email(user, role, branch=None, default_password=None):
    """Send a congratulations welcome email with login credentials and reset link."""
    frontend_url = getattr(settings, "FRONTEND_URL", "http://localhost:5173").rstrip("/")
    login_url = f"{frontend_url}/login"
    reset_link = build_reset_link(user)
    branch_name = f"{branch.name} ({branch.code})" if branch else "All Branches"

    role_default_password = DEFAULT_ROLE_PASSWORDS.get(role.code, "nettech@123")
    context = {
        "full_name": user.full_name or user.email,
        "email": user.email,
        "role_name": role.name,
        "branch_name": branch_name,
        "default_password": default_password,
        "role_default_password": role_default_password,
        "login_url": login_url,
        "reset_link": reset_link,
    }
    html_message = render_to_string("emails/welcome_account.html", context)
    password_line = (
        f"Default Password: {default_password}\n"
        if default_password
        else f"Default Role Password: {role_default_password} (or your existing password)\n"
    )
    plain_message = (
        f"Congratulations {context['full_name']}!\n\n"
        f"Your account has been created in Nettech India CMS as {role.name} ({branch_name}).\n"
        f"Login Email: {user.email}\n"
        f"{password_line}"
        f"Login URL: {login_url}\n"
        f"Create New Password: {reset_link}\n"
    )
    send_mail(
        subject=f"Welcome to Nettech India CMS - Your {role.name} Account",
        message=plain_message,
        from_email=getattr(settings, "DEFAULT_FROM_EMAIL", "noreply@nettechindia.in"),
        recipient_list=[user.email],
        html_message=html_message,
        fail_silently=False,
    )


@transaction.atomic
def provision_user_with_role(
    *,
    email,
    full_name="",
    phone="",
    role_code,
    branch=None,
    password=None,
    send_email=True,
):
    """Create or update a user, assign a Branch+Role, and send a welcome email."""
    normalized_email = User.objects.normalize_email(email.strip())
    role_label = dict(Role.Code.choices).get(role_code, role_code.replace("_", " ").title())
    role, _ = Role.objects.get_or_create(
        code=role_code,
        defaults={"name": role_label, "is_active": True},
    )

    user = User.objects.filter(email__iexact=normalized_email).first()
    is_new_user = user is None
    assigned_password = None

    if is_new_user:
        assigned_password = password or DEFAULT_ROLE_PASSWORDS.get(role_code, "nettech@123")
        user = User.objects.create_user(
            email=normalized_email,
            password=assigned_password,
            full_name=full_name.strip(),
            phone=phone.strip(),
            is_active=True,
        )
    else:
        updated_fields = []
        if full_name.strip() and not user.full_name:
            user.full_name = full_name.strip()
            updated_fields.append("full_name")
        if phone.strip() and not user.phone:
            user.phone = phone.strip()
            updated_fields.append("phone")
        if not user.is_active:
            user.is_active = True
            updated_fields.append("is_active")
        if updated_fields:
            user.save(update_fields=updated_fields)

    assignment, _ = UserBranchRole.objects.get_or_create(
        user=user,
        branch=branch,
        role=role,
        defaults={"is_active": True},
    )
    if not assignment.is_active:
        assignment.is_active = True
        assignment.save(update_fields=["is_active"])

    if send_email:
        transaction.on_commit(
            lambda: send_welcome_email(
                user=user,
                role=role,
                branch=branch,
                default_password=assigned_password,
            )
        )

    return user, assignment, assigned_password, is_new_user

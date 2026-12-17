from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models
from django.db.models import F, Q
from backend.apps.branches.models import Branch
from backend.apps.common.models import TimeStampedModel


class UserManager(BaseUserManager):
    """Custom manager for User using email as the primary login identifier."""

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("An email address is required.")
        email = self.normalize_email(email)
        username = extra_fields.get("username")
        if username == "":
            extra_fields["username"] = None
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")
        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(email, password=password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin, TimeStampedModel):
    """Custom login account for all CMS users (staff, trainers, students, admins)."""

    email = models.EmailField(max_length=255, unique=True)
    username = models.CharField(max_length=150, unique=True, null=True, blank=True)
    full_name = models.CharField(max_length=150, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    class Meta:
        db_table = "users"
        ordering = ["email"]
        indexes = [
            models.Index(fields=["is_active"], name="idx_users_is_active"),
        ]

    def __str__(self):
        return self.email


class Role(TimeStampedModel):
    """System role definition using stable role codes."""

    class Code(models.TextChoices):
        SUPER_ADMIN = "SUPER_ADMIN", "Super Admin"
        BRANCH_MANAGER = "BRANCH_MANAGER", "Branch Manager"
        HR = "HR", "HR"
        SALES = "SALES", "Sales / Counsellor"
        TRAINER = "TRAINER", "Trainer"
        STUDENT = "STUDENT", "Student"
        EMPLOYEE = "EMPLOYEE", "Employee / Staff"

    code = models.CharField(max_length=32, unique=True, choices=Code.choices)
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)

    permissions = models.ManyToManyField(
        "Permission",
        through="RolePermission",
        related_name="roles",
        blank=True,
    )

    class Meta:
        db_table = "roles"
        ordering = ["code"]

    def __str__(self):
        return f"{self.code} ({self.name})"


class Permission(TimeStampedModel):
    """Granular permission codename (e.g., attendance.mark, student.admission.create)."""

    codename = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        db_table = "permissions"
        ordering = ["codename"]

    def __str__(self):
        return self.codename


class RolePermission(TimeStampedModel):
    """Maps a Role to its granted Permissions."""

    role = models.ForeignKey(
        Role,
        on_delete=models.CASCADE,
        related_name="role_permissions",
    )
    permission = models.ForeignKey(
        Permission,
        on_delete=models.CASCADE,
        related_name="role_permissions",
    )

    class Meta:
        db_table = "role_permissions"
        constraints = [
            models.UniqueConstraint(
                fields=["role", "permission"],
                name="uq_role_permission",
            ),
        ]

    def __str__(self):
        return f"{self.role.code} -> {self.permission.codename}"


class UserBranchRole(TimeStampedModel):
    """Links a User to a Branch (nullable for global Super Admin) and a Role."""

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="user_branch_roles",
    )
    branch = models.ForeignKey(
        Branch,
        on_delete=models.PROTECT,
        related_name="user_branch_roles",
        null=True,
        blank=True,
    )
    role = models.ForeignKey(
        Role,
        on_delete=models.PROTECT,
        related_name="user_branch_roles",
    )
    active_from = models.DateField(null=True, blank=True)
    active_to = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = "user_branch_roles"
        constraints = [
            models.UniqueConstraint(
                fields=["user", "branch", "role"],
                name="uq_user_branch_role",
            ),
            models.UniqueConstraint(
                fields=["user", "role"],
                condition=Q(branch__isnull=True),
                name="uq_user_global_role",
            ),
            models.CheckConstraint(
                condition=Q(active_to__isnull=True)
                | Q(active_from__isnull=True)
                | Q(active_to__gte=F("active_from")),
                name="chk_user_branch_role_dates",
            ),
        ]
        indexes = [
            models.Index(fields=["user", "is_active"], name="idx_ubr_user_active"),
            models.Index(fields=["branch", "role", "is_active"], name="idx_ubr_branch_role_active"),
        ]

    def __str__(self):
        branch_label = self.branch.code if self.branch else "ALL_BRANCHES"
        return f"{self.user.email} | {branch_label} | {self.role.code}"

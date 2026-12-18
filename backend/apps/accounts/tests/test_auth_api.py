from datetime import timedelta
import re

from django.contrib.auth import get_user_model
from django.core import mail
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from backend.apps.accounts.models import Permission, Role, RolePermission, UserBranchRole
from backend.apps.branches.models import Branch

User = get_user_model()


class AuthAPITests(APITestCase):
    def setUp(self):
        self.branch = Branch.objects.create(code="ANDHERI", name="Andheri Branch")
        self.role = Role.objects.create(
            code=Role.Code.BRANCH_MANAGER,
            name="Branch Manager",
        )
        self.perm = Permission.objects.create(
            codename="attendance.mark",
            description="Can mark attendance",
        )
        RolePermission.objects.create(role=self.role, permission=self.perm)

        self.user = User.objects.create_user(
            email="manager@nettech.in",
            username="raj_manager",
            full_name="Raj Sharma",
            password="StrongPassword123!",
        )
        UserBranchRole.objects.create(
            user=self.user,
            branch=self.branch,
            role=self.role,
            is_active=True,
        )

        self.login_url = reverse("auth-login")
        self.refresh_url = reverse("auth-refresh")
        self.logout_url = reverse("auth-logout")
        self.me_url = reverse("auth-me")
        self.forgot_password_url = reverse("auth-forgot-password")
        self.reset_password_url = reverse("auth-reset-password")

    def test_login_with_email_returns_tokens_and_scope(self):
        response = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "StrongPassword123!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)
        self.assertEqual(response.data["user"]["email"], "manager@nettech.in")
        self.assertEqual(response.data["user"]["permissions"], ["attendance.mark"])
        self.assertEqual(len(response.data["user"]["branches"]), 1)
        self.assertEqual(response.data["user"]["branches"][0]["code"], "ANDHERI")

    def test_login_with_username_succeeds(self):
        response = self.client.post(
            self.login_url,
            {"username": "raj_manager", "password": "StrongPassword123!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)

    def test_login_invalid_password_fails(self):
        response = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "WrongPassword"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_login_inactive_user_fails(self):
        self.user.is_active = False
        self.user.save(update_fields=["is_active"])
        response = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "StrongPassword123!"},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_me_requires_authentication(self):
        response = self.client.get(self.me_url)
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_me_excludes_expired_branch_role(self):
        expired_branch = Branch.objects.create(code="DADAR", name="Dadar Branch")
        trainer_role = Role.objects.create(code=Role.Code.TRAINER, name="Trainer")
        UserBranchRole.objects.create(
            user=self.user,
            branch=expired_branch,
            role=trainer_role,
            active_to=timezone.localdate() - timedelta(days=1),
            is_active=True,
        )

        login_resp = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "StrongPassword123!"},
            format="json",
        )
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login_resp.data['access']}")

        me_resp = self.client.get(self.me_url)
        self.assertEqual(me_resp.status_code, status.HTTP_200_OK)
        branch_codes = [b["code"] for b in me_resp.data["branches"]]
        self.assertEqual(branch_codes, ["ANDHERI"])

    def test_refresh_and_logout_blacklist(self):
        login_resp = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "StrongPassword123!"},
            format="json",
        )
        access = login_resp.data["access"]
        refresh = login_resp.data["refresh"]

        refresh_resp = self.client.post(
            self.refresh_url,
            {"refresh": refresh},
            format="json",
        )
        self.assertEqual(refresh_resp.status_code, status.HTTP_200_OK)
        new_refresh = refresh_resp.data["refresh"]

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        logout_resp = self.client.post(
            self.logout_url,
            {"refresh": new_refresh},
            format="json",
        )
        self.assertEqual(logout_resp.status_code, status.HTTP_200_OK)

        reuse_resp = self.client.post(
            self.refresh_url,
            {"refresh": new_refresh},
            format="json",
        )
        self.assertEqual(reuse_resp.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_forgot_and_reset_password_flow_for_any_role(self):
        forgot_resp = self.client.post(
            self.forgot_password_url,
            {"email": "manager@nettech.in"},
            format="json",
        )
        self.assertEqual(forgot_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(mail.outbox), 1)
        body = mail.outbox[0].body
        match = re.search(r"uid=([^&\s]+)&token=([^\s]+)", body)
        self.assertIsNotNone(match)
        uid, token = match.group(1), match.group(2)

        reset_resp = self.client.post(
            self.reset_password_url,
            {
                "uid": uid,
                "token": token,
                "new_password": "NewStrongPassword456!",
            },
            format="json",
        )
        self.assertEqual(reset_resp.status_code, status.HTTP_200_OK)

        login_resp = self.client.post(
            self.login_url,
            {"email": "manager@nettech.in", "password": "NewStrongPassword456!"},
            format="json",
        )
        self.assertEqual(login_resp.status_code, status.HTTP_200_OK)

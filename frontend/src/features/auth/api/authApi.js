const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v1";

const ACCESS_TOKEN_KEY = "cms_access_token";
const REFRESH_TOKEN_KEY = "cms_refresh_token";
const USER_KEY = "cms_user";

export const tokenStorage = {
  getAccess: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_TOKEN_KEY),
  getUser: () => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  setSession: ({ access, refresh, user }) => {
    if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};

function extractErrorMessage(data, fallback = "Something went wrong. Please try again.") {
  if (!data) return fallback;
  if (typeof data === "string") return data;
  if (data.detail) {
    return Array.isArray(data.detail) ? data.detail[0] : String(data.detail);
  }
  const firstKey = Object.keys(data)[0];
  if (firstKey) {
    const val = data[firstKey];
    return Array.isArray(val) ? String(val[0]) : String(val);
  }
  return fallback;
}

async function refreshAccessToken() {
  const refresh = tokenStorage.getRefresh();
  if (!refresh) return null;

  const response = await fetch(`${API_BASE_URL}/auth/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) {
    tokenStorage.clear();
    return null;
  }

  const data = await response.json();
  tokenStorage.setSession({
    access: data.access,
    refresh: data.refresh || refresh,
  });
  return data.access;
}

export async function apiRequest(
  path,
  { method = "GET", body, auth = true, _retry = false } = {}
) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const access = tokenStorage.getAccess();

    if (!access) {
      throw new Error(
        "Access token missing. Please login again."
      );
    }

    headers.Authorization = `Bearer ${access}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401 && auth && !_retry) {
    const newAccess = await refreshAccessToken();

    if (newAccess) {
      return apiRequest(path, {
        method,
        body,
        auth,
        _retry: true,
      });
    }
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(
      extractErrorMessage(
        data,
        `Request failed (${response.status})`
      )
    );

    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
}

export async function loginRequest({ identifier, password }) {
  const data = await apiRequest("/auth/login/", {
    method: "POST",
    body: { email: identifier, password },
    auth: false,
  });
  tokenStorage.setSession(data);
  return data;
}

export async function fetchMeRequest() {
  const user = await apiRequest("/auth/me/", { method: "GET", auth: true });
  tokenStorage.setSession({ user });
  return user;
}

export async function logoutRequest() {
  const refresh = tokenStorage.getRefresh();
  try {
    if (refresh && tokenStorage.getAccess()) {
      await apiRequest("/auth/logout/", {
        method: "POST",
        body: { refresh },
        auth: true,
      });
    }
  } finally {
    tokenStorage.clear();
  }
}

export async function forgotPasswordRequest({ email }) {
  return apiRequest("/auth/forgot-password/", {
    method: "POST",
    body: { email },
    auth: false,
  });
}

export async function resetPasswordRequest({ uid, token, newPassword }) {
  return apiRequest("/auth/reset-password/", {
    method: "POST",
    body: { uid, token, new_password: newPassword },
    auth: false,
  });
}

export async function listBranchesRequest() {
  return apiRequest("/branches/", { method: "GET", auth: true });
}

export async function createBranchRequest(payload) {
  return apiRequest("/branches/", {
    method: "POST",
    body: payload,
    auth: true,
  });
}

export async function updateBranchRequest(id, payload) {
  return apiRequest(`/branches/${id}/`, {
    method: "PATCH",
    body: payload,
    auth: true,
  });
}

export async function deleteBranchRequest(id) {
  return apiRequest(`/branches/${id}/`, {
    method: "DELETE",
    auth: true,
  });
}

export async function listUsersRequest() {
  return apiRequest("/auth/users/", { method: "GET", auth: true });
}

export async function listUsersByRoleRequest(roleCodes = []) {
  const users = await listUsersRequest();
  if (!Array.isArray(users)) return [];
  if (!roleCodes || roleCodes.length === 0) return users;
  return users.filter((u) =>
    (u.roles || []).some((r) => roleCodes.includes(r.role_code))
  );
}

export async function provisionUserRequest(payload) {
  return apiRequest("/auth/users/", {
    method: "POST",
    body: payload,
    auth: true,
  });
}

const DEFAULT_PASSWORDS_BY_ROLE = {
  SUPER_ADMIN: "admin@123",
  BRANCH_MANAGER: "manager@123",
  HR: "hr@123",
  SALES: "sales@123",
  TRAINER: "trainer@123",
  STUDENT: "student@123",
  EMPLOYEE: "employee@123",
};

export async function provisionRoleForBranch({
  branches = [],
  branchName = "",
  email = "",
  fullName = "",
  phone = "",
  roleCode,
}) {
  const cleanEmail = email.trim();
  if (!cleanEmail) {
    return { ok: false, message: "Email is required to send welcome credentials." };
  }

  const matchedBranch =
    branches.find((b) => b.name.toLowerCase() === branchName.trim().toLowerCase()) ||
    branches[0];

  if (roleCode !== "SUPER_ADMIN" && !matchedBranch) {
    return {
      ok: false,
      message:
        "No branch found in database yet. Create a branch in Branch Management first so login & welcome email can be sent.",
    };
  }

  const res = await provisionUserRequest({
    email: cleanEmail,
    full_name: fullName.trim(),
    phone: phone.trim(),
    role_code: roleCode,
    branch_id: roleCode === "SUPER_ADMIN" ? null : matchedBranch.id,
  });

  const defaultPwd = DEFAULT_PASSWORDS_BY_ROLE[roleCode] || "nettech@123";
  if (res.is_new_user) {
    return {
      ok: true,
      message: `Account created for "${fullName || cleanEmail}" and welcome email sent to ${cleanEmail} (default password: ${defaultPwd}).`,
    };
  }
  return {
    ok: true,
    message: `Assigned ${roleCode} role to existing account ${cleanEmail} and sent email (existing password kept; or use Create New Password link in email).`,
  };
}

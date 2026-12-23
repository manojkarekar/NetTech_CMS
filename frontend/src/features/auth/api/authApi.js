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

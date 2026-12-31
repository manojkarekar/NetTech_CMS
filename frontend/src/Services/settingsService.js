function getAccessToken() {
  return (
    localStorage.getItem("cms_access_token") ||
    sessionStorage.getItem("cms_access_token") ||
    localStorage.getItem("token") ||
    ""
  );
}

function getApiBaseUrl() {
  const envBase =
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL) ||
    "http://127.0.0.1:8000/api/v1";
  return String(envBase).replace(/\/+$/, "");
}

async function request(path, options = {}) {
  const token = getAccessToken();
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (response.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    let detail = data?.detail || data?.message;

    if (!detail && data && typeof data === "object") {
      const firstKey = Object.keys(data)[0];
      const firstValue = data[firstKey];
      detail = Array.isArray(firstValue) ? firstValue[0] : String(firstValue);
    }

    const error = new Error(detail || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

const settingsService = {
  async getOverview() {
    return request("/settings/");
  },

  async getProfile() {
    return request("/settings/profile/");
  },

  async updateProfile(payload) {
    return request("/settings/profile/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  async getOrganization() {
    return request("/settings/organization/");
  },

  async updateOrganization(payload) {
    return request("/settings/organization/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  async getPreferences() {
    return request("/settings/preferences/");
  },

  async updatePreferences(payload) {
    return request("/settings/preferences/", {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },

  async changePassword({ currentPassword, newPassword, confirmPassword }) {
    return request("/settings/change-password/", {
      method: "POST",
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      }),
    });
  },
};

export default settingsService;
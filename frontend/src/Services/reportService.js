function buildReportQuery(params = {}) {
  const searchParams = new URLSearchParams();

  if (params.type) {
    searchParams.set("type", String(params.type).trim());
  }
  if (params.branch && params.branch !== "All Branches") {
    searchParams.set("branch", String(params.branch).trim());
  }
  if (params.fromDate || params.from_date) {
    searchParams.set("from_date", String(params.fromDate || params.from_date).trim());
  }
  if (params.toDate || params.to_date) {
    searchParams.set("to_date", String(params.toDate || params.to_date).trim());
  }

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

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

function parseFilenameFromDisposition(headerValue, fallbackName) {
  if (!headerValue) return fallbackName;
  const match = /filename\*?=(?:UTF-8''|")?([^";\r\n]+)/i.exec(headerValue);
  if (!match?.[1]) return fallbackName;
  return decodeURIComponent(match[1].replace(/"/g, "").trim());
}

async function parseErrorResponse(response, fallbackPrefix) {
  let detail = `${fallbackPrefix} (${response.status})`;
  try {
    const data = await response.json();
    detail = data?.detail || data?.message || detail;
  } catch {
    // Ignore non-JSON error bodies
  }
  const error = new Error(detail);
  error.status = response.status;
  return error;
}

const reportService = {
  async getPreview(params = {}) {
    const query = buildReportQuery(params);
    const url = `${getApiBaseUrl()}/reports/preview/${query}`;
    const token = getAccessToken();

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw await parseErrorResponse(response, "Request failed");
    }

    return response.json();
  },

  async downloadCsv(params = {}) {
    const query = buildReportQuery(params);
    const url = `${getApiBaseUrl()}/reports/export/csv/${query}`;
    const token = getAccessToken();

    const response = await fetch(url, {
      method: "GET",
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!response.ok) {
      throw await parseErrorResponse(response, "Export failed");
    }

    const blob = await response.blob();
    const fallbackName = `${String(params.type || "report")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-report.csv`;
    const filename = parseFilenameFromDisposition(
      response.headers.get("Content-Disposition"),
      fallbackName
    );

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);

    return { filename };
  },
};

export default reportService;
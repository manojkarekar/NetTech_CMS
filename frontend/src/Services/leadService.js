import { apiRequest } from "../features/auth/api/authApi";

const LEADS_PATH = "/leads/";
const COURSES_PATH = "/courses/";
const BRANCHES_PATH = "/branches/";

function buildPath(basePath, params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });
  const query = searchParams.toString();
  return query ? `${basePath}?${query}` : basePath;
}

function unwrapList(response) {
  const data = response?.data ?? response;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.results)) return data.data.results;
  return [];
}

const leadService = {
  async getLeads(params = {}) {
    const response = await apiRequest(buildPath(LEADS_PATH, params), {
      method: "GET",
      auth: true,
    });
    return unwrapList(response);
  },

  async getLead(id) {
    const response = await apiRequest(`${LEADS_PATH}${id}/`, {
      method: "GET",
      auth: true,
    });
    return response?.data ?? response;
  },

  async createLead(payload) {
    const response = await apiRequest(LEADS_PATH, {
      method: "POST",
      body: payload,
      auth: true,
    });
    return response?.data ?? response;
  },

  async updateLead(id, payload) {
    const response = await apiRequest(`${LEADS_PATH}${id}/`, {
      method: "PATCH",
      body: payload,
      auth: true,
    });
    return response?.data ?? response;
  },

  async updateStatus(id, status) {
    const response = await apiRequest(`${LEADS_PATH}${id}/status/`, {
      method: "PATCH",
      body: { status },
      auth: true,
    });
    return response?.data ?? response;
  },

  async deleteLead(id) {
    const response = await apiRequest(`${LEADS_PATH}${id}/`, {
      method: "DELETE",
      auth: true,
    });
    return response?.data ?? response;
  },

  async getCourses() {
    const response = await apiRequest(COURSES_PATH, {
      method: "GET",
      auth: true,
    });
    return unwrapList(response);
  },

  async getBranches() {
    const response = await apiRequest(BRANCHES_PATH, {
      method: "GET",
      auth: true,
    });
    return unwrapList(response);
  },
};

export default leadService;
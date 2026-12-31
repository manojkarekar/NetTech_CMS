import { apiRequest } from "../features/auth/api/authApi";

const PROGRESS_PATH = "/academic-progress/";
const BRANCHES_PATH = "/branches/";

function buildPath(basePath, params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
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

const academicProgressService = {
  async getRecords(params = {}) {
    const response = await apiRequest(buildPath(PROGRESS_PATH, params), {
      method: "GET",
      auth: true,
    });
    return unwrapList(response);
  },

  async getRecord(id) {
    const response = await apiRequest(`${PROGRESS_PATH}${id}/`, {
      method: "GET",
      auth: true,
    });
    return response?.data ?? response;
  },

  async createRecord(payload) {
    const response = await apiRequest(PROGRESS_PATH, {
      method: "POST",
      body: payload,
      auth: true,
    });
    return response?.data ?? response;
  },

  async updateRecord(id, payload) {
    const response = await apiRequest(`${PROGRESS_PATH}${id}/`, {
      method: "PATCH",
      body: payload,
      auth: true,
    });
    return response?.data ?? response;
  },

  async deleteRecord(id) {
    const response = await apiRequest(`${PROGRESS_PATH}${id}/`, {
      method: "DELETE",
      auth: true,
    });
    return response?.data ?? response;
  },

  async getBranches(params = {}) {
    const response = await apiRequest(buildPath(BRANCHES_PATH, params), {
      method: "GET",
      auth: true,
    });
    return unwrapList(response);
  },
};

export default academicProgressService;
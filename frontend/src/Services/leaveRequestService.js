import { apiRequest } from "../features/auth/api/authApi";

const BASE_URL = "/leavemanagement/requests/";

const leaveRequestService = {
  getLeaveRequests: async () => {
    return await apiRequest(BASE_URL);
  },

  create: async (data) => {
    return await apiRequest(BASE_URL, {
      method: "POST",
      body: data,
    });
  },

  // Alias for existing component
  createLeaveRequest: async (data) => {
    return await apiRequest(BASE_URL, {
      method: "POST",
      body: data,
    });
  },

  cancel: async (id) => {
    return await apiRequest(`${BASE_URL}${id}/cancel/`, {
      method: "POST",
    });
  },

  approve: async (id) => {
    return await apiRequest(`${BASE_URL}${id}/approve/`, {
      method: "POST",
    });
  },

  reject: async (id) => {
    return await apiRequest(`${BASE_URL}${id}/reject/`, {
      method: "POST",
    });
  },
};

export default leaveRequestService;
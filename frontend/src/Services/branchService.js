
import { apiRequest } from "../features/auth/api/authApi";

const branchService = {
  async getBranches() {
    const response = await apiRequest("/branches/");

    console.log("Branches API Response:", response);

    return response;
  },

  async getBranch(id) {
    return apiRequest(`/branches/${id}/`);
  },

  async createBranch(data) {
    return apiRequest("/branches/", {
      method: "POST",
      body: data,
    });
  },

  async updateBranch(id, data) {
    return apiRequest(`/branches/${id}/`, {
      method: "PATCH",
      body: data,
    });
  },

  async deleteBranch(id) {
    return apiRequest(`/branches/${id}/`, {
      method: "DELETE",
    });
  },
};

export default branchService;

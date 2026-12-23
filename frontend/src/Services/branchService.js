
import { apiRequest } from "../features/auth/api/authApi";

const branchService = {
  // Get all branches
  async getBranches() {
    return apiRequest("/branches/");
  },

  // Get branch by ID
  async getBranch(id) {
    return apiRequest(`/branches/${id}/`);
  },

  // Create branch + branch manager login
  async createBranch(data) {
    return apiRequest("/branches/", {
      method: "POST",
      body: data,
    });
  },

  // Update branch details
  async updateBranch(id, data) {
    return apiRequest(`/branches/${id}/`, {
      method: "PATCH",
      body: data,
    });
  },

  // Delete branch
  async deleteBranch(id) {
    return apiRequest(`/branches/${id}/`, {
      method: "DELETE",
    });
  },
};

export default branchService;

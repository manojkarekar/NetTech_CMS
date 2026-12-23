import { apiRequest } from "../features/auth/api/authApi";

const doubtManagementService = {
  // Get student enrolled courses
  async getMyCourses() {
    return apiRequest("/courses/my-courses/");
  },

  // Get own doubts
  async getMyDoubts() {
    return apiRequest("/doubtmanagement/student/");
  },

  // Submit doubt
  async createDoubt(data) {
    return apiRequest("/doubtmanagement/student/create/", {
      method: "POST",
      body: data,
    });
  },

  // Read single doubt
  async getMyDoubt(id) {
    return apiRequest(`/doubtmanagement/student/${id}/`);
  },

  // Trainer: list doubts
  async getTrainerDoubts() {
    return apiRequest("/doubtmanagement/trainer/");
  },

  // Trainer: create doubt record
  async createTrainerDoubt(data) {
    return apiRequest("/doubtmanagement/trainer/", {
      method: "POST",
      body: data,
    });
  },

  // Trainer: update / answer / status
  async updateDoubt(id, data) {
    return apiRequest(`/doubtmanagement/trainer/${id}/`, {
      method: "PATCH",
      body: data,
    });
  },

  // Trainer: delete
  async deleteDoubt(id) {
    return apiRequest(`/doubtmanagement/trainer/${id}/`, {
      method: "DELETE",
    });
  },
};

export default doubtManagementService;
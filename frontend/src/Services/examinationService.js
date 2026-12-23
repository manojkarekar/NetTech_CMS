
import { apiRequest } from "../features/auth/api/authApi";

const examinationService = {
  // Get logged-in student's examinations
  async getMyExaminations() {
    return apiRequest("/examinations/my-examinations/");
  },

  // Get all examinations (Admin)
  async getAllExaminations() {
    return apiRequest("/examinations/");
  },

  // Create examination (Admin)
  async createExamination(data) {
    return apiRequest("/examinations/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Get examination by ID (Admin)
  async getExaminationById(id) {
    return apiRequest(`/examinations/${id}/`);
  },

  // Update examination (Admin)
  async updateExamination(id, data) {
    return apiRequest(`/examinations/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Delete examination (Admin)
  async deleteExamination(id) {
    return apiRequest(`/examinations/${id}/`, {
      method: "DELETE",
    });
  },
};

export default examinationService;

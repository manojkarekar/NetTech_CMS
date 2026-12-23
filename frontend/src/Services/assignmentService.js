
import { apiRequest } from "../features/auth/api/authApi";

const assignmentService = {
  // Student: Get active assignments
  async getMyAssignments() {
    return apiRequest("/assignments/student/");
  },

  // Student: Get my submissions and grading status
  async getMySubmissions() {
    return apiRequest("/assignments/student/my-submissions/");
  },

  // Student: Submit assignment
  async submitAssignment(data) {
    return apiRequest("/assignments/student/submit/", {
      method: "POST",
      body: data,
    });
  },

  // Trainer: Get assignments
  async getTrainerAssignments() {
    return apiRequest("/assignments/trainer/");
  },

  // Trainer: Create assignment
  async createAssignment(data) {
    return apiRequest("/assignments/trainer/", {
      method: "POST",
      body: data,
    });
  },

  // Trainer: Update assignment
  async updateAssignment(id, data) {
    return apiRequest(`/assignments/trainer/${id}/`, {
      method: "PATCH",
      body: data,
    });
  },

  // Trainer: Delete assignment
  async deleteAssignment(id) {
    return apiRequest(`/assignments/trainer/${id}/`, {
      method: "DELETE",
    });
  },

  // Trainer: View assignment submissions
  async getAssignmentSubmissions(id) {
    return apiRequest(
      `/assignments/trainer/${id}/submissions/`
    );
  },

  // Trainer: Review submission
  async reviewSubmission(id, data) {
    return apiRequest(
      `/assignments/trainer/submissions/${id}/review/`,
      {
        method: "PATCH",
        body: data,
      }
    );
  },
};

export default assignmentService;

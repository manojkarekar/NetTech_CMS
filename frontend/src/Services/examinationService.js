import { apiRequest } from "../features/auth/api/authApi";

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      searchParams.set(key, String(value).trim());
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

const examinationService = {
  // Get logged-in student's examinations (or all records if Super Admin)
  async getMyExaminations() {
    return apiRequest("/examinations/my-examinations/");
  },

  // Get batch examinations (scoped to trainer's branch, or all for Super Admin)
  async getAllExaminations(params = {}) {
    return apiRequest(`/examinations/${buildQueryString(params)}`);
  },

  // Create batch examination (Trainer for own branch, or Super Admin)
  async createExamination(data) {
    return apiRequest("/examinations/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Get examination by ID
  async getExaminationById(id) {
    return apiRequest(`/examinations/${id}/`);
  },

  // Update examination (Super Admin)
  async updateExamination(id, data) {
    return apiRequest(`/examinations/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Delete examination (Super Admin)
  async deleteExamination(id) {
    return apiRequest(`/examinations/${id}/`, {
      method: "DELETE",
    });
  },

  // Super Admin-only student examination results endpoints
  async getStudentExaminations(params = {}) {
    return apiRequest(
      `/examinations/student-examinations/${buildQueryString(params)}`
    );
  },

  async getStudentExaminationById(id) {
    return apiRequest(`/examinations/student-examinations/${id}/`);
  },

  async createStudentExamination(data) {
    return apiRequest("/examinations/student-examinations/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  async updateStudentExamination(id, data) {
    return apiRequest(`/examinations/student-examinations/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  async deleteStudentExamination(id) {
    return apiRequest(`/examinations/student-examinations/${id}/`, {
      method: "DELETE",
    });
  },
};

export default examinationService;
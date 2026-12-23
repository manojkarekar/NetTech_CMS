import { apiRequest } from "../features/auth/api/authApi";

const attendanceService = {
  // Get all attendance records
  async getAttendance(params = {}) {
    const query = new URLSearchParams(params).toString();

    return apiRequest(
      `/attendance/${query ? `?${query}` : ""}`
    );
  },

  // Get student's own attendance
  async getMyAttendance() {
    return apiRequest("/attendance/my-attendance/");
  },

  // Get attendance by ID
  async getAttendanceById(id) {
    return apiRequest(`/attendance/${id}/`);
  },

  // Create attendance
  async createAttendance(data) {
    return apiRequest("/attendance/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Update attendance
  async updateAttendance(id, data) {
    return apiRequest(`/attendance/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Delete attendance
  async deleteAttendance(id) {
    return apiRequest(`/attendance/${id}/`, {
      method: "DELETE",
    });
  },
};

export default attendanceService;
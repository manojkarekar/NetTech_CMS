
import { apiRequest } from "../features/auth/api/authApi";

const studentService = {
  // Get all students
  async getStudents() {
    return apiRequest("/students/");
  },

  // Get student by ID
  async getStudent(id) {
    return apiRequest(`/students/${id}/`);
  },

  // Get logged-in student's profile
  async getMyProfile() {
    return apiRequest("/students/me/");
  },

  // Create student
  async createStudent(data) {
    return apiRequest("/students/", {
      method: "POST",
      body: data,
    });
  },

  // Update student
  async updateStudent(id, data) {
    return apiRequest(`/students/${id}/`, {
      method: "PATCH",
      body: data,
    });
  },

  // Delete student
  async deleteStudent(id) {
    return apiRequest(`/students/${id}/`, {
      method: "DELETE",
    });
  },

  // Activate student
  async activateStudent(id) {
    return apiRequest(`/students/${id}/`, {
      method: "PATCH",
      body: {
        status: "ACTIVE",
      },
    });
  },

  // Deactivate student
  async deactivateStudent(id) {
    return apiRequest(`/students/${id}/`, {
      method: "PATCH",
      body: {
        status: "INACTIVE",
      },
    });
  },

  // Get logged-in student's courses
  async getMyCourses() {
    return apiRequest("/courses/my-courses/");
  },
};

export default studentService;

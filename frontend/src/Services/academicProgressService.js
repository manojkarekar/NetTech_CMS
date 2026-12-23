import { apiRequest } from "../features/auth/api/authApi";

const academicProgressService = {
  // Get logged-in student's academic progress
  async getMyAcademicProgress() {
    return apiRequest("/students/academic-progress/");
  },
};

export default academicProgressService;
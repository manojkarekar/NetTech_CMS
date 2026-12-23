
import { apiRequest } from "../features/auth/api/authApi";

const studyMaterialService = {
  // Student: Get published study materials
  async getMyMaterials(courseId = null) {
    const query = courseId
      ? `?course=${encodeURIComponent(courseId)}`
      : "";

    return apiRequest(`/study-materials/my-materials/${query}`);
  },

  // Admin: Get all materials
  async getAllMaterials() {
    return apiRequest("/study-materials/");
  },

  // Admin: Create material
  async createMaterial(data) {
    return apiRequest("/study-materials/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Admin: Get material by ID
  async getMaterialById(id) {
    return apiRequest(`/study-materials/${id}/`);
  },

  // Admin: Update material
  async updateMaterial(id, data) {
    return apiRequest(`/study-materials/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Admin: Delete material
  async deleteMaterial(id) {
    return apiRequest(`/study-materials/${id}/`, {
      method: "DELETE",
    });
  },
};

export default studyMaterialService;

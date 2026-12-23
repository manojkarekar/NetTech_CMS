
import { apiRequest, tokenStorage } from "../features/auth/api/authApi";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "/api/v1";

const BASE_URL = "/certificates/";

const certificateService = {
  // Fetch certificates for logged-in student
  getStudentCertificates: async () => {
    return await apiRequest(`${BASE_URL}student/`);
  },

  // Download original HR-issued certificate PDF
  downloadCertificate: async (id) => {
    const response = await fetch(
      `${API_BASE_URL}${BASE_URL}student/${id}/download/`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${tokenStorage.getAccess()}`,
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);

      throw new Error(
        errorData?.detail || "Failed to download certificate."
      );
    }

    const blob = await response.blob();

    return blob;
  },
};

export default certificateService;

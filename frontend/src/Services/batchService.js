// frontend/src/Services/batchService.js
import { apiRequest } from "../features/auth/api/authApi";

const batchService = {
  getBatches: (params = {}) => apiRequest("/batches/", { method: "GET", params }),
  createBatch: (payload) =>
    apiRequest("/batches/", {
      method: "POST",
      body: payload, // keep as plain object if apiRequest JSON.stringifies
    }),
  updateBatch: (id, payload) =>
    apiRequest(`/batches/${id}/`, {
      method: "PATCH",
      body: payload,
    }),
  deleteBatch: (id) =>
    apiRequest(`/batches/${id}/`, {
      method: "DELETE",
    }),
};

export default batchService;
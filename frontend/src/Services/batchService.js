
import { apiRequest } from "../features/auth/api/authApi";

// Get all batches
export const getBatches = async () => {
  return await apiRequest("/batches/");
};

// Get batch by ID
export const getBatchById = async (id) => {
  return await apiRequest(`/batches/${id}/`);
};

// Create batch
export const createBatch = async (data) => {
  return await apiRequest("/batches/", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

// Update batch
export const updateBatch = async (id, data) => {
  return await apiRequest(`/batches/${id}/`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

// Partial update batch
export const patchBatch = async (id, data) => {
  return await apiRequest(`/batches/${id}/`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
};

// Delete batch
export const deleteBatch = async (id) => {
  return await apiRequest(`/batches/${id}/`, {
    method: "DELETE",
  });
};

// Enroll students into batch
export const enrollStudents = async (id, studentIds) => {
  return await apiRequest(`/batches/${id}/enroll/`, {
    method: "POST",
    body: JSON.stringify({
      student_ids: studentIds,
    }),
  });
};

// Default export
const batchService = {
  getBatches,
  getBatchById,
  createBatch,
  updateBatch,
  patchBatch,
  deleteBatch,
  enrollStudents,
};

export default batchService;

import { apiRequest } from "../features/auth/api/authApi";

function buildQuery(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      value !== "All"
    ) {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const getTrainers = async (params = {}) => {
  return await apiRequest(`/trainers/trainers/${buildQuery(params)}`);
};

export const getTrainerById = async (id) => {
  return await apiRequest(`/trainers/trainers/${id}/`);
};

export const createTrainer = async (data) => {
  return await apiRequest("/trainers/trainers/", {
    method: "POST",
    body: data,
  });
};

export const updateTrainer = async (id, data) => {
  return await apiRequest(`/trainers/trainers/${id}/`, {
    method: "PUT",
    body: data,
  });
};

export const patchTrainer = async (id, data) => {
  return await apiRequest(`/trainers/trainers/${id}/`, {
    method: "PATCH",
    body: data,
  });
};

export const deleteTrainer = async (id) => {
  return await apiRequest(`/trainers/trainers/${id}/`, {
    method: "DELETE",
  });
};

const trainerService = {
  getTrainers,
  getTrainerById,
  createTrainer,
  updateTrainer,
  patchTrainer,
  deleteTrainer,
};

export default trainerService;
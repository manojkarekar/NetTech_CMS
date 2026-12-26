import { apiRequest } from "../features/auth/api/authApi";

// Get all HR accounts
export const getHRUsers = () => {
  return apiRequest("/hr/");
};

// Create HR account
export const createHR = (data) => {
  return apiRequest("/hr/create/", {
    method: "POST",
    body: data,
  });
};
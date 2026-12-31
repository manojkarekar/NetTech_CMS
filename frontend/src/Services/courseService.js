import { apiRequest } from "../features/auth/api/authApi";

export function fetchCoursesRequest(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set("search", params.search);
  if (params.status && params.status !== "All") {
    query.set("status", params.status);
  }
  if (params.category && params.category !== "All") {
    query.set("category", params.category);
  }
  const qs = query.toString();
  return apiRequest(`/courses/${qs ? `?${qs}` : ""}`, {
    method: "GET",
    auth: true,
  });
}

export function createCourseRequest(payload) {
  return apiRequest("/courses/", {
    method: "POST",
    body: payload,
    auth: true,
  });
}

export function updateCourseRequest(id, payload) {
  return apiRequest(`/courses/${id}/`, {
    method: "PATCH",
    body: payload,
    auth: true,
  });
}

export function deleteCourseRequest(id) {
  return apiRequest(`/courses/${id}/`, {
    method: "DELETE",
    auth: true,
  });
}
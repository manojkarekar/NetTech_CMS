import { apiRequest } from "../features/auth/api/authApi";

const BASE_URL = "/notifications/student/";

const notificationService = {
  getNotifications: async () => {
    return await apiRequest(BASE_URL);
  },

  markAsRead: async (id) => {
    return await apiRequest(`${BASE_URL}${id}/read/`, {
      method: "PATCH",
    });
  },

  markAllAsRead: async () => {
    return await apiRequest(`${BASE_URL}mark-all-read/`, {
      method: "PATCH",
    });
  },

  getUnreadCount: async () => {
    return await apiRequest(`${BASE_URL}unread-count/`);
  },
};

export default notificationService;
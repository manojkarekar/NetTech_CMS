import { apiRequest } from "../features/auth/api/authApi";

const batchService = {
  async getMyBatches() {
    return apiRequest("/batches/my-batches/");
  },

  async getMySchedule() {
    return apiRequest("/batches/my-schedule/");
  },
};

export default batchService;
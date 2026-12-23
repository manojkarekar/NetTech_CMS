import { apiRequest } from "../features/auth/api/authApi";

const feeService = {
  getStudentFees: async () => {
    return await apiRequest("/fees/student/");
  },

  submitStudentPayment: async (paymentData) => {
    return await apiRequest("/fees/payments/submit/", {
      method: "POST",
      body: paymentData,
    });
  },
};

export default feeService;
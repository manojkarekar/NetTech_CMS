import { apiRequest } from "../features/auth/api/authApi";

function buildQueryString(params = {}) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      searchParams.set(key, String(value).trim());
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

const feeService = {
  // Student self-service endpoints
  async getStudentFees() {
    return apiRequest("/fees/student/");
  },

  async submitStudentPayment(paymentData) {
    return apiRequest("/fees/payments/submit/", {
      method: "POST",
      body: paymentData,
    });
  },

  // Super Admin read-only endpoints
  async getPayments(params = {}) {
    return apiRequest(`/fees/payments/${buildQueryString(params)}`);
  },

  async getPaymentById(id) {
    return apiRequest(`/fees/payments/${id}/`);
  },

  async getStudentFeeAccounts(params = {}) {
    return apiRequest(`/fees/student-fees/${buildQueryString(params)}`);
  },

  async getStudentFeeAccountById(id) {
    return apiRequest(`/fees/student-fees/${id}/`);
  },

  async getSummary(params = {}) {
    return apiRequest(`/fees/summary/${buildQueryString(params)}`);
  },
};

export default feeService;
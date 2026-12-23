import { useEffect, useState } from "react";
import {
  CalendarDays,
  Send,
  RefreshCw,
  Eye,
  XCircle,
} from "lucide-react";

import leaveRequestService from "../../../Services/leaveRequestService";

const LeaveRequest = () => {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All Requests");

  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [cancelingId, setCancelingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    start_date: "",
    end_date: "",
    reason: "",
  });

  // FETCH LEAVE REQUESTS
  const loadLeaveRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await leaveRequestService.getLeaveRequests();

      const data = response?.results ?? response;

      setLeaveRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err?.message || "Failed to load leave requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaveRequests();
  }, []);

  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CALCULATE LEAVE DAYS
  const getDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    return Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    ) + 1;
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // SUBMIT LEAVE REQUEST
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      if (formData.end_date < formData.start_date) {
        setError("End date cannot be before start date.");
        return;
      }

      if (!formData.reason.trim()) {
        setError("Please enter the leave reason.");
        return;
      }

      await leaveRequestService.create({
        start_date: formData.start_date,
        end_date: formData.end_date,
        reason: formData.reason.trim(),
      });

      setFormData({
        start_date: "",
        end_date: "",
        reason: "",
      });

      setShowForm(false);

      setSuccess("Leave request submitted successfully.");

      await loadLeaveRequests();
    } catch (err) {
      setError(
        err?.message || "Failed to submit leave request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // CANCEL LEAVE REQUEST
  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this leave request?"
    );

    if (!confirmCancel) return;

    try {
      setCancelingId(id);
      setError("");
      setSuccess("");

      await leaveRequestService.cancelLeave(id);

      setSuccess("Leave request cancelled successfully.");

      await loadLeaveRequests();
    } catch (err) {
      setError(
        err?.message || "Failed to cancel leave request."
      );
    } finally {
      setCancelingId(null);
    }
  };

  // STATUS NORMALIZATION
  const normalizeStatus = (status) => {
    return String(status || "PENDING").toUpperCase();
  };

  // FILTER REQUESTS
  const filteredRequests = leaveRequests.filter((request) => {
    const status = normalizeStatus(request.status);

    return (
      filter === "All Requests" ||
      status === filter.toUpperCase()
    );
  });

  // STATUS STYLE
  const statusStyle = (status) => {
    switch (normalizeStatus(status)) {
      case "APPROVED":
        return "bg-emerald-50 text-emerald-700";

      case "REJECTED":
        return "bg-red-50 text-red-700";

      case "CANCELLED":
        return "bg-slate-100 text-slate-600";

      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  // STATISTICS
  const totalRequests = leaveRequests.length;

  const pendingRequests = leaveRequests.filter(
    (request) => normalizeStatus(request.status) === "PENDING"
  ).length;

  const approvedRequests = leaveRequests.filter(
    (request) => normalizeStatus(request.status) === "APPROVED"
  ).length;

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* HEADER */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Leave Request
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Apply for leave and track your request approvals.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={loadLeaveRequests}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(!showForm);
                setError("");
              }}
              className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#216b7d]"
            >
              <CalendarDays size={17} />
              Apply for Leave
            </button>
          </div>
        </div>

        {/* SUCCESS */}
        {success && (
          <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {success}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* STATISTICS */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Requests
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {totalRequests}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Pending Requests
            </p>

            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingRequests}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Approved Requests
            </p>

            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {approvedRequests}
            </h2>
          </div>
        </div>

        {/* APPLY LEAVE FORM */}
        {showForm && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-800">
              New Leave Application
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* START AND END DATE */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Date
                  </label>

                  <input
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleChange}
                    min={
                      formData.start_date ||
                      new Date().toLocaleDateString("en-CA")
                    }
                    required
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
                  />
                </div>
              </div>

              {/* DAYS */}
              {formData.start_date && formData.end_date && (
                <p className="text-sm font-medium text-cyan-800">
                  Total leave days:{" "}
                  {getDays(formData.start_date, formData.end_date)}
                </p>
              )}

              {/* REASON */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Leave Reason
                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Explain why you need leave..."
                  required
                  minLength={3}
                  rows={4}
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-100"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white hover:bg-[#216b7d] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send size={16} />

                  {submitting
                    ? "Submitting..."
                    : "Submit Request"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* LEAVE HISTORY */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Leave History
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View your previous and current leave applications.
              </p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-cyan-700"
            >
              <option>All Requests</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Start Date
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    End Date
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Days
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Reason
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      Loading leave requests...
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="border-t border-slate-200 transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                        {formatDate(request.start_date)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                        {formatDate(request.end_date)}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {getDays(
                          request.start_date,
                          request.end_date
                        )}
                      </td>

                      <td className="max-w-xs px-5 py-4 text-sm text-slate-700">
                        <p className="truncate">
                          {request.reason}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                            request.status
                          )}`}
                        >
                          {normalizeStatus(request.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            title="View leave reason"
                            onClick={() =>
                              window.alert(request.reason)
                            }
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-cyan-800 hover:bg-cyan-50"
                          >
                            <Eye size={16} />
                          </button>

                          {normalizeStatus(request.status) ===
                            "PENDING" && (
                            <button
                              type="button"
                              disabled={cancelingId === request.id}
                              onClick={() =>
                                handleCancel(request.id)
                              }
                              className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                              <XCircle size={16} />

                              {cancelingId === request.id
                                ? "Cancelling..."
                                : "Cancel"}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}

                {!loading && filteredRequests.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No leave requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p>Student Portal</p>
        </footer>
      </div>
    </div>
  );
};

export default LeaveRequest;
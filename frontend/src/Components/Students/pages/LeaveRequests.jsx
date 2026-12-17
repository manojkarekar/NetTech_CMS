
import { useState } from "react";
import {
  CalendarDays,
  Send,
} from "lucide-react";

const LeaveRequest = () => {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All Requests");

  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      type: "Medical Leave",
      startDate: "10 Dec 2026",
      endDate: "11 Dec 2026",
      days: 2,
      reason: "Fever and health issues.",
      status: "Approved",
      appliedOn: "9 Dec 2026",
    },
    {
      id: 2,
      type: "Personal Leave",
      startDate: "22 Dec 2026",
      endDate: "23 Dec 2026",
      days: 2,
      reason: "Personal family work.",
      status: "Pending",
      appliedOn: "17 Dec 2026",
    },
    {
      id: 3,
      type: "Other",
      startDate: "5 Dec 2026",
      endDate: "5 Dec 2026",
      days: 1,
      reason: "Urgent personal work.",
      status: "Rejected",
      appliedOn: "4 Dec 2026",
    },
  ]);

  const [formData, setFormData] = useState({
    type: "Medical Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const filteredRequests = leaveRequests.filter((request) => {
    return (
      filter === "All Requests" ||
      request.status === filter
    );
  });

  const getDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    return (
      Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.endDate < formData.startDate) {
      alert("End date cannot be before start date.");
      return;
    }

    const newRequest = {
      id: Date.now(),
      type: formData.type,
      startDate: new Date(formData.startDate).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),
      endDate: new Date(formData.endDate).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),
      days: getDays(formData.startDate, formData.endDate),
      reason: formData.reason,
      status: "Pending",
      appliedOn: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setLeaveRequests([newRequest, ...leaveRequests]);

    setFormData({
      type: "Medical Leave",
      startDate: "",
      endDate: "",
      reason: "",
    });

    setShowForm(false);
  };

  const handleCancel = (id) => {
    setLeaveRequests(
      leaveRequests.filter((request) => request.id !== id)
    );
  };

  const statusStyle = (status) => {
    if (status === "Approved") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (status === "Rejected") {
      return "bg-red-50 text-red-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Leave Request
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Apply for leave and track your request approvals.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#216b7d]"
          >
            <CalendarDays size={17} />
            Apply for Leave
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Requests</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {leaveRequests.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Pending Requests</p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {
                leaveRequests.filter(
                  (request) => request.status === "Pending"
                ).length
              }
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Approved Requests</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {
                leaveRequests.filter(
                  (request) => request.status === "Approved"
                ).length
              }
            </h2>
          </div>
        </div>

        {/* Leave Application Form */}
        {showForm && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-800">
              New Leave Application
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Leave Type */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Leave Type
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-700"
                >
                  <option>Medical Leave</option>
                  <option>Personal Leave</option>
                  <option>Family Emergency</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Date
                  </label>

                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Date
                  </label>

                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate || new Date().toISOString().split("T")[0]}
                    required
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                  />
                </div>
              </div>

              {/* Reason */}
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
                  rows={4}
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white hover:bg-[#216b7d]"
                >
                  <Send size={16} />
                  Submit Request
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

        {/* Leave Request History */}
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
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Leave Type
                  </th>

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
                    Status
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredRequests.map((request) => (
                  <tr
                    key={request.id}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {request.type}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                      {request.startDate}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                      {request.endDate}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {request.days}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {request.status === "Pending" ? (
                        <button
                          type="button"
                          onClick={() => handleCancel(request.id)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          Cancel
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            alert(request.reason)
                          }
                          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                        >
                          View
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {filteredRequests.length === 0 && (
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

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>

          <p>Student portal · Demo session</p>
        </footer>
      </div>
    </div>
  );
};

export default LeaveRequest;

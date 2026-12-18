
import { useState } from "react";
import {
  CalendarPlus,
  Send,
  X,
} from "lucide-react";

const LeaveRequests = () => {
  const [showModal, setShowModal] = useState(false);

  const [leaveRequests, setLeaveRequests] = useState([]);

  const [formData, setFormData] = useState({
    leaveType: "Casual Leave",
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      ...formData,
      status: "Pending",
    };

    setLeaveRequests([...leaveRequests, newRequest]);

    setFormData({
      leaveType: "Casual Leave",
      fromDate: "",
      toDate: "",
      reason: "",
    });

    setShowModal(false);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-50 text-emerald-700";
      case "Rejected":
        return "bg-red-50 text-red-700";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  return (
    <div className="min-h-full bg-[#f1f7f8] px-5 py-6 sm:px-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

        <div>
          <h1 className="text-2xl font-bold text-[#243b4b]">
            Leave Requests
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Prepare and review your trainer leave requests.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2
          bg-[#176b80] hover:bg-[#12596b] text-white
          px-5 py-2.5 rounded-lg text-sm font-semibold
          transition duration-200"
        >
          <CalendarPlus size={16} />
          New Request
        </button>

      </div>

      {/* Leave Requests */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        {leaveRequests.length === 0 ? (

          <div className="px-5 py-5 text-sm text-gray-500">
            No leave requests in this session.
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-[#f5f9fa] text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-medium">Leave Type</th>
                  <th className="px-5 py-4 font-medium">From Date</th>
                  <th className="px-5 py-4 font-medium">To Date</th>
                  <th className="px-5 py-4 font-medium">Reason</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {leaveRequests.map((request) => (

                  <tr
                    key={request.id}
                    className="border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {request.leaveType}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {request.fromDate}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {request.toDate}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {request.reason}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>

                ))}
              </tbody>

            </table>

          </div>

        )}

      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-2
      border-t border-gray-200 mt-5 pt-4 text-sm text-gray-500">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </div>

      {/* New Leave Request Modal */}
      {showModal && (

        <div className="fixed inset-0 z-50 bg-black/40
        flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between
            px-6 py-4 border-b border-gray-200">

              <h2 className="text-lg font-bold text-[#243b4b]">
                New Leave Request
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={18} />
              </button>

            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Leave Type
                </label>

                <select
                  name="leaveType"
                  value={formData.leaveType}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg
                  px-3 py-2.5 text-sm outline-none focus:border-[#176b80]"
                >
                  <option>Casual Leave</option>
                  <option>Sick Leave</option>
                  <option>Emergency Leave</option>
                  <option>Paid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    From Date
                  </label>

                  <input
                    type="date"
                    name="fromDate"
                    value={formData.fromDate}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-lg
                    px-3 py-2.5 text-sm outline-none focus:border-[#176b80]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To Date
                  </label>

                  <input
                    type="date"
                    name="toDate"
                    value={formData.toDate}
                    onChange={handleChange}
                    required
                    min={formData.fromDate}
                    className="w-full border border-gray-200 rounded-lg
                    px-3 py-2.5 text-sm outline-none focus:border-[#176b80]"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason
                </label>

                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Enter reason for leave..."
                  className="w-full border border-gray-200 rounded-lg
                  px-3 py-2.5 text-sm outline-none resize-none
                  focus:border-[#176b80]"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 border border-gray-200
                  rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2.5
                  bg-[#176b80] hover:bg-[#12596b] text-white
                  rounded-lg text-sm font-semibold"
                >
                  <Send size={15} />
                  Submit Request
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
};

export default LeaveRequests;

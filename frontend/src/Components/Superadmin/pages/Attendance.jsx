/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useMemo, useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Settings2,
  ChevronDown,
  Eye,
  X,
  TrendingUp,
  Check,
  Clock,
  Sparkles,
} from "lucide-react";

const Attendance = () => {

  // ================= STATE =================

  const [records, setRecords] = useState([
    {
      id: 1,
      record: "FS-2403",
      reference: "Full Stack",
      branch: "Andheri",
      owner: "Ankit Rao",
      updated: "9:00 AM",
      status: "Running",
      recordState: "Active",
      attendanceRate: 92,
      updatedToday: true,
    },
    {
      id: 2,
      record: "DA-1802",
      reference: "Data Analytics",
      branch: "Borivali",
      owner: "Sneha Iyer",
      updated: "11:30 AM",
      status: "Running",
      recordState: "Active",
      attendanceRate: 88,
      updatedToday: true,
    },
    {
      id: 3,
      record: "CC-0914",
      reference: "Cloud Computing",
      branch: "Dadar",
      owner: "Kunal Mehta",
      updated: "2:00 PM",
      status: "Upcoming",
      recordState: "Pending",
      attendanceRate: 90,
      updatedToday: false,
    },
    {
      id: 4,
      record: "UI-0803",
      reference: "UI Development",
      branch: "Thane",
      owner: "Rhea Nair",
      updated: "4:30 PM",
      status: "Running",
      recordState: "Active",
      attendanceRate: 98,
      updatedToday: true,
    },
  ]);

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [recordFilter, setRecordFilter] = useState("All records");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [error, setError] = useState("");

  const itemsPerPage = 4;

  // ================= FORM =================

  const initialForm = {
    record: "",
    reference: "",
    branch: "",
    owner: "",
    updated: "",
    status: "Running",
    recordState: "Active",
    attendanceRate: "",
  };

  const [form, setForm] = useState(initialForm);

  const tabs = ["All", "Active", "Pending", "Archived"];

  const recordStates = ["Active", "Pending", "Archived"];

  const batchStatuses = ["Running", "Upcoming", "Completed"];

  const branches = [
    "Andheri",
    "Borivali",
    "Dadar",
    "Thane",
  ];

  // ================= STATISTICS =================

  const stats = useMemo(() => {

    const total = records.length;

    const active = records.filter(
      (item) => item.recordState === "Active"
    ).length;

    const pending = records.filter(
      (item) => item.recordState === "Pending"
    ).length;

    const updatedToday = records.filter(
      (item) => item.updatedToday
    ).length;

    const averageAttendance = total
      ? Math.round(
          records.reduce(
            (sum, item) =>
              sum + Number(item.attendanceRate || 0),
            0
          ) / total
        )
      : 0;

    return [
      {
        title: "Total Attendance",
        value: `${averageAttendance}%`,
        icon: TrendingUp,
        color: "bg-cyan-50 text-cyan-700",
        footer: "↗ +12 this month",
      },
      {
        title: "Active",
        value: active,
        icon: Check,
        color: "bg-emerald-50 text-emerald-700",
        footer: `${total ? ((active / total) * 100).toFixed(1) : 0}% of total`,
      },
      {
        title: "Pending review",
        value: pending,
        icon: Clock,
        color: "bg-amber-50 text-amber-700",
        footer: "Needs attention",
      },
      {
        title: "Updated today",
        value: updatedToday,
        icon: Sparkles,
        color: "bg-cyan-50 text-cyan-700",
        footer: "Latest updates",
      },
    ];

  }, [records]);

  // ================= SEARCH AND FILTER =================

  const filteredRecords = useMemo(() => {

    return records.filter((item) => {

      const matchesTab =
        activeTab === "All" ||
        item.recordState === activeTab;

      const searchValue = search.toLowerCase().trim();

      const matchesSearch = [
        item.record,
        item.reference,
        item.branch,
        item.owner,
        item.updated,
        item.status,
      ].some((value) =>
        String(value).toLowerCase().includes(searchValue)
      );

      const matchesFilter =
        recordFilter === "All records" ||
        item.recordState === recordFilter;

      return matchesTab && matchesSearch && matchesFilter;

    });

  }, [records, activeTab, search, recordFilter]);

  // ================= PAGINATION =================

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRecords.length / itemsPerPage)
  );

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages));
  }, [totalPages]);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentRecords = filteredRecords.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setActiveTab("All");
    setSearch("");
    setRecordFilter("All records");
    setCurrentPage(1);
  };

  // ================= ADD ATTENDANCE =================

  const handleAddRecord = (e) => {
    e.preventDefault();

    const duplicate = records.some(
      (item) =>
        item.record.toLowerCase() ===
        form.record.trim().toLowerCase()
    );

    if (duplicate) {
      setError("This record ID already exists.");
      return;
    }

    const newRecord = {
      ...form,
      id: Date.now(),
      record: form.record.trim(),
      reference: form.reference.trim(),
      owner: form.owner.trim(),
      updated: "Today",
      updatedToday: true,
      attendanceRate: Number(form.attendanceRate),
    };

    setRecords((prev) => [...prev, newRecord]);

    setForm(initialForm);
    setError("");
    setShowAddModal(false);
    clearFilters();
  };

  // ================= UPDATE STATUS =================

  const updateRecordStatus = (id, status) => {

    setRecords((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, updatedToday: true }
          : item
      )
    );

    setSelectedRecord((prev) =>
      prev && prev.id === id
        ? { ...prev, status }
        : prev
    );
  };

  // ================= ARCHIVE =================

  const archiveRecord = (id) => {

    const item = records.find(
      (record) => record.id === id
    );

    if (!item) return;

    if (!window.confirm(`Are you sure you want to archive ${item.record}?`)) {
      return;
    }

    setRecords((prev) =>
      prev.map((record) =>
        record.id === id
          ? {
              ...record,
              recordState: "Archived",
              updated: "Today",
              updatedToday: true,
            }
          : record
      )
    );

    setSelectedRecord(null);
  };

  // ================= EXPORT CSV =================

  const exportRecords = () => {

    const headers = [
      "Record",
      "Reference",
      "Branch",
      "Owner",
      "Updated",
      "Attendance Rate",
      "Status",
      "Record State",
    ];

    const rows = filteredRecords.map((item) => [
      item.record,
      item.reference,
      item.branch,
      item.owner,
      item.updated,
      `${item.attendanceRate}%`,
      item.status,
      item.recordState,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance-records.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // ================= STATUS COLORS =================

  const getStatusStyle = (status) => {

    const styles = {
      Running: "bg-gray-100 text-gray-600",
      Upcoming: "bg-cyan-50 text-cyan-700",
      Completed: "bg-emerald-50 text-emerald-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  // ================= CLOSE MODALS =================

  const closeAddModal = () => {
    setShowAddModal(false);
    setForm(initialForm);
    setError("");
  };

  // ================= UI =================

  return (
    <div className="w-full min-h-screen bg-[#f5f8f9] p-8">

      {/* PAGE HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

        <div>

          <p className="text-[10px] font-bold tracking-[1.5px] uppercase text-cyan-700">
            ● Super Administrator
          </p>

          <h1 className="text-2xl font-medium text-slate-800 mt-2">
            Attendance
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Monitor attendance records, trends and daily exceptions.
          </p>

        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={exportRecords}
            className="flex items-center gap-2 px-4 py-3 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <FileText size={16} />
            Export
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-3 text-sm text-white bg-[#193B56] rounded-lg hover:bg-[#122E44] transition"
          >
            <Plus size={16} />
            Add new
          </button>

        </div>

      </div>

      {/* STATISTICS CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-5">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >

              <div className="flex items-start justify-between">

                <p className="text-xs text-gray-500">
                  {item.title}
                </p>

                <div className={`p-2.5 rounded-xl ${item.color}`}>
                  <Icon size={19} />
                </div>

              </div>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                {item.value}
              </h2>

              <p className="text-[10px] text-gray-400 mt-10">
                {item.footer}
              </p>

            </div>

          );

        })}

      </div>

      {/* ATTENDANCE TABLE */}

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        {/* TABS */}

        <div className="flex items-center gap-7 px-5 border-b border-gray-200 overflow-x-auto">

          {tabs.map((tab) => (

            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setCurrentPage(1);
              }}
              className={`py-4 text-xs whitespace-nowrap border-b-2 transition ${
                activeTab === tab
                  ? "text-cyan-700 border-cyan-700 font-semibold"
                  : "text-gray-500 border-transparent hover:text-slate-800"
              }`}
            >
              {tab}
            </button>

          ))}

        </div>

        {/* SEARCH AND FILTERS */}

        <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-gray-100">

          <div className="relative flex-1 min-w-[220px] max-w-[330px]">

            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search attendance..."
              className="w-full pl-9 pr-3 py-3 text-xs border border-gray-200 rounded-lg outline-none focus:border-cyan-600"
            />

          </div>

          <div className="relative">

            <select
              value={recordFilter}
              onChange={(e) => {
                setRecordFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none w-32 px-3 py-3 pr-8 text-xs text-gray-600 bg-white border border-gray-200 rounded-lg outline-none cursor-pointer"
            >

              <option value="All records">All records</option>

              {recordStates.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}

            </select>

            <ChevronDown
              size={14}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
            />

          </div>

          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-3 py-3 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <Settings2 size={15} />
            Clear filters
          </button>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px] text-left">

            <thead className="bg-[#f8fafb] border-b border-gray-100">

              <tr className="text-[9px] uppercase tracking-wide text-gray-500">

                <th className="px-4 py-4 font-semibold">
                  Record
                </th>

                <th className="px-4 py-4 font-semibold">
                  Reference
                </th>

                <th className="px-4 py-4 font-semibold">
                  Branch
                </th>

                <th className="px-4 py-4 font-semibold">
                  Owner
                </th>

                <th className="px-4 py-4 font-semibold">
                  Updated
                </th>

                <th className="px-4 py-4 font-semibold">
                  Status
                </th>

                <th className="px-4 py-4 font-semibold">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {currentRecords.length > 0 ? (

                currentRecords.map((item) => (

                  <tr
                    key={item.id}
                    className="border-b border-gray-100 hover:bg-gray-50/70 transition"
                  >

                    <td className="px-4 py-4 text-[11px] font-semibold text-cyan-800">
                      {item.record}
                    </td>

                    <td className="px-4 py-4 text-[11px] text-gray-500">
                      {item.reference}
                    </td>

                    {/* BRANCH */}

                    <td className="px-4 py-4 text-[11px] text-gray-500">
                      {item.branch}
                    </td>

                    <td className="px-4 py-4 text-[11px] text-gray-500">
                      {item.owner}
                    </td>

                    <td className="px-4 py-4 text-[11px] text-gray-500">
                      {item.updated}
                    </td>

                    <td className="px-4 py-4">

                      <span
                        className={`inline-block px-2 py-1 rounded-md text-[9px] ${getStatusStyle(item.status)}`}
                      >
                        {item.status}
                      </span>

                    </td>

                    <td className="px-4 py-3">

                      <div className="flex items-center gap-1.5">

                        <button
                          onClick={() => setSelectedRecord(item)}
                          className="flex items-center gap-1 px-2 py-2 text-[9px] text-gray-600 border border-gray-200 rounded-md hover:bg-gray-50"
                        >
                          <Eye size={12} />
                          View details
                        </button>

                        <button
                          onClick={() => setSelectedRecord(item)}
                          title="View attendance details"
                          className="p-2 text-gray-500 border border-gray-200 rounded-md hover:bg-gray-50"
                        >
                          <FileText size={14} />
                        </button>

                        <button
                          disabled={item.recordState === "Archived"}
                          onClick={() => archiveRecord(item.id)}
                          title="Archive attendance record"
                          className="p-2 text-red-400 border border-gray-200 rounded-md hover:bg-red-50 disabled:opacity-40"
                        >
                          <X size={14} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-10 text-sm text-gray-400"
                  >
                    No attendance records found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">

          <p className="text-[10px] text-gray-500">

            Showing{" "}
            {filteredRecords.length === 0 ? 0 : startIndex + 1}

            {" "}to{" "}

            {Math.min(
              startIndex + itemsPerPage,
              filteredRecords.length
            )}

            {" "}of {filteredRecords.length} records

          </p>

          <div className="flex items-center gap-1">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((prev) => Math.max(1, prev - 1))
              }
              className="px-2 py-2 text-[10px] text-gray-500 border border-gray-200 rounded-md disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 text-[10px] rounded-md border ${
                  currentPage === page
                    ? "bg-[#193B56] text-white border-[#193B56]"
                    : "text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>

            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(totalPages, prev + 1)
                )
              }
              className="px-2 py-2 text-[10px] text-gray-500 border border-gray-200 rounded-md disabled:opacity-40"
            >
              Next
            </button>

          </div>

        </div>

      </div>

      {/* ================= DETAILS MODAL ================= */}

      {selectedRecord && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedRecord(null)}
        >

          <div
            className="bg-white w-full max-w-md rounded-xl shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-lg font-semibold text-slate-800">
                Attendance Details
              </h2>

              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={20} />
              </button>

            </div>

            <div className="space-y-4 text-sm">

              {[
                ["Record", selectedRecord.record],
                ["Reference", selectedRecord.reference],
                ["Branch", selectedRecord.branch],
                ["Owner", selectedRecord.owner],
                ["Updated", selectedRecord.updated],
                ["Attendance Rate", `${selectedRecord.attendanceRate}%`],
                ["Record State", selectedRecord.recordState],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="flex justify-between gap-3 border-b border-gray-100 pb-3"
                >
                  <span className="text-gray-500">
                    {label}
                  </span>

                  <span className="font-medium text-slate-800">
                    {value}
                  </span>

                </div>

              ))}

              <div className="flex items-center justify-between gap-3">

                <label className="text-gray-500">
                  Status
                </label>

                <select
                  value={selectedRecord.status}
                  disabled={selectedRecord.recordState === "Archived"}
                  onChange={(e) =>
                    updateRecordStatus(
                      selectedRecord.id,
                      e.target.value
                    )
                  }
                  className="p-2 text-xs border border-gray-200 rounded-lg outline-none"
                >

                  {batchStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}

                </select>

              </div>

            </div>

            <button
              onClick={() => setSelectedRecord(null)}
              className="w-full mt-6 py-3 bg-[#193B56] text-white rounded-lg text-sm hover:bg-[#122E44]"
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* ================= ADD ATTENDANCE MODAL ================= */}

      {showAddModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={closeAddModal}
        >

          <form
            onSubmit={handleAddRecord}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-xl shadow-xl p-6 max-h-[90vh] overflow-y-auto"
          >

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-lg font-semibold text-slate-800">
                Add Attendance Record
              </h2>

              <button
                type="button"
                onClick={closeAddModal}
                className="text-gray-500 hover:text-red-500"
              >
                <X size={20} />
              </button>

            </div>

            <div className="space-y-3">

              <input
                required
                placeholder="Record ID (e.g. FS-2404)"
                value={form.record}
                onChange={(e) => {
                  setForm({ ...form, record: e.target.value });
                  setError("");
                }}
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-cyan-600"
              />

              <input
                required
                placeholder="Reference / Course"
                value={form.reference}
                onChange={(e) =>
                  setForm({ ...form, reference: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-cyan-600"
              />

              <select
                required
                value={form.branch}
                onChange={(e) =>
                  setForm({ ...form, branch: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none"
              >
                <option value="">Select Branch</option>

                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}

              </select>

              <input
                required
                placeholder="Owner / Trainer name"
                value={form.owner}
                onChange={(e) =>
                  setForm({ ...form, owner: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-cyan-600"
              />

              <input
                required
                type="number"
                min="0"
                max="100"
                placeholder="Attendance percentage"
                value={form.attendanceRate}
                onChange={(e) =>
                  setForm({ ...form, attendanceRate: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none focus:border-cyan-600"
              />

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none"
              >

                {batchStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}

              </select>

              <select
                value={form.recordState}
                onChange={(e) =>
                  setForm({ ...form, recordState: e.target.value })
                }
                className="w-full p-3 text-sm border border-gray-200 rounded-lg outline-none"
              >

                {recordStates.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}

              </select>

              {error && (
                <p className="text-xs text-red-500">
                  {error}
                </p>
              )}

            </div>

            <div className="flex gap-3 mt-6">

              <button
                type="button"
                onClick={closeAddModal}
                className="flex-1 py-3 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 py-3 text-sm bg-[#193B56] text-white rounded-lg hover:bg-[#122E44]"
              >
                Add Attendance
              </button>

            </div>

          </form>

        </div>

      )}

    </div>
  );
};

export default Attendance;

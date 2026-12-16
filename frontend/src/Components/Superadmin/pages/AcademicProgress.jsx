/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

// ================= SAMPLE DATA =================

const initialRecords = [
  { id: 1, student: "Aarav Sharma", branch: "Thane", course: "Full Stack Development", completion: 57, trainer: "Kabir Shah", status: "Needs Support" },
  { id: 2, student: "Ishita Patel", branch: "Andheri", course: "Cyber Security", completion: 64, trainer: "Diya Kulkarni", status: "On Track" },
  { id: 3, student: "Rohan Mehta", branch: "Borivali", course: "Cloud Computing", completion: 71, trainer: "Arjun Rao", status: "On Track" },
  { id: 4, student: "Ananya Desai", branch: "Dadar", course: "Data Science", completion: 78, trainer: "Sana Sheikh", status: "On Track" },
  { id: 5, student: "Vedant Joshi", branch: "Navi Mumbai", course: "Digital Marketing", completion: 85, trainer: "Riya More", status: "On Track" },
  { id: 6, student: "Meera Nair", branch: "Panvel", course: "Graphic Design", completion: 92, trainer: "Aditya Pawar", status: "Needs Support" },
  { id: 7, student: "Kabir Shah", branch: "Thane", course: "Python Programming", completion: 99, trainer: "Kabir Shah", status: "On Track" },
  { id: 8, student: "Aditi Rao", branch: "Andheri", course: "Full Stack Development", completion: 73, trainer: "Diya Kulkarni", status: "On Track" },
  { id: 9, student: "Neha Patil", branch: "Borivali", course: "Data Science", completion: 45, trainer: "Arjun Rao", status: "Needs Support" },
  { id: 10, student: "Rahul Verma", branch: "Dadar", course: "Cyber Security", completion: 88, trainer: "Sana Sheikh", status: "On Track" },
  { id: 11, student: "Priya Shah", branch: "Navi Mumbai", course: "Cloud Computing", completion: 61, trainer: "Riya More", status: "On Track" },
  { id: 12, student: "Omkar Patil", branch: "Panvel", course: "Python Programming", completion: 39, trainer: "Aditya Pawar", status: "Needs Support" },
  { id: 13, student: "Sahil Khan", branch: "Thane", course: "Graphic Design", completion: 80, trainer: "Kabir Shah", status: "On Track" },
  { id: 14, student: "Pooja Nair", branch: "Andheri", course: "Digital Marketing", completion: 68, trainer: "Diya Kulkarni", status: "On Track" },
  { id: 15, student: "Karan Mehta", branch: "Borivali", course: "Full Stack Development", completion: 52, trainer: "Arjun Rao", status: "Needs Support" },
  { id: 16, student: "Sneha Desai", branch: "Dadar", course: "Cloud Computing", completion: 94, trainer: "Sana Sheikh", status: "On Track" },
  { id: 17, student: "Dev Joshi", branch: "Navi Mumbai", course: "Data Science", completion: 76, trainer: "Riya More", status: "On Track" },
  { id: 18, student: "Mira Shah", branch: "Panvel", course: "Cyber Security", completion: 48, trainer: "Aditya Pawar", status: "Needs Support" },
  { id: 19, student: "Aryan Rao", branch: "Thane", course: "Digital Marketing", completion: 90, trainer: "Kabir Shah", status: "On Track" },
  { id: 20, student: "Tara Kulkarni", branch: "Andheri", course: "Graphic Design", completion: 83, trainer: "Diya Kulkarni", status: "On Track" },
  { id: 21, student: "Nikhil More", branch: "Borivali", course: "Python Programming", completion: 56, trainer: "Arjun Rao", status: "Needs Support" },
  { id: 22, student: "Riya Sharma", branch: "Dadar", course: "Full Stack Development", completion: 72, trainer: "Sana Sheikh", status: "On Track" },
  { id: 23, student: "Aditya Nair", branch: "Navi Mumbai", course: "Cyber Security", completion: 95, trainer: "Riya More", status: "On Track" },
  { id: 24, student: "Sana Patil", branch: "Panvel", course: "Data Science", completion: 42, trainer: "Aditya Pawar", status: "Needs Support" },
];

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const emptyForm = {
  student: "",
  branch: "Thane",
  course: "",
  completion: 0,
  trainer: "",
  status: "On Track",
};

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const styles =
    status === "Needs Support"
      ? "bg-[#FFF3D9] text-[#956313]"
      : "bg-[#E7F5EF] text-[#176A50]";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= ADD / EDIT MODAL =================

function ProgressModal({ show, onClose, onSave, editingRecord }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      editingRecord
        ? { ...editingRecord }
        : { ...emptyForm }
    );
  }, [editingRecord, show]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F]";

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const completion = Number(form.completion);

    if (completion < 0 || completion > 100) {
      alert("Completion must be between 0 and 100.");
      return;
    }

    onSave({
      ...form,
      completion,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingRecord ? "Edit Progress Record" : "Add Progress Record"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Update student academic progress.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Student Name *
            </label>
            <input
              name="student"
              value={form.student}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter student name"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch *
              </label>
              <select
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className={inputClass}
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course *
              </label>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter course"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Completion (%)
              </label>
              <input
                type="number"
                name="completion"
                value={form.completion}
                onChange={handleChange}
                min="0"
                max="100"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Trainer *
              </label>
              <input
                name="trainer"
                value={form.trainer}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter trainer"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option>On Track</option>
                <option>Needs Support</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
            >
              {editingRecord ? "Save Changes" : "Add Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= MAIN COMPONENT =================

function AcademicProgress() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  // ================= SEARCH, FILTER AND SORT =================

  const filteredRecords = useMemo(() => {
    let result = records.filter((record) => {
      const query = search.toLowerCase();

      const matchesSearch =
        record.student.toLowerCase().includes(query) ||
        record.branch.toLowerCase().includes(query) ||
        record.course.toLowerCase().includes(query) ||
        record.trainer.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesBranch =
        branchFilter === "All" || record.branch === branchFilter;

      return matchesSearch && matchesStatus && matchesBranch;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [records, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);

  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= BRANCH SORT =================

  const handleBranchSort = () => {
    setSortDirection((prev) => {
      if (prev === "none") return "asc";
      if (prev === "asc") return "desc";
      return "none";
    });

    setCurrentPage(1);
  };

  // ================= ADD / EDIT =================

  const openAddModal = () => {
    setEditingRecord(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setShowModal(true);
    setActiveMenu(null);
    setViewRecord(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRecord(null);
  };

  const handleSave = (form) => {
    if (editingRecord) {
      setRecords((prev) =>
        prev.map((record) =>
          record.id === editingRecord.id
            ? { ...record, ...form }
            : record
        )
      );
    } else {
      setRecords((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);

      setCurrentPage(1);
    }

    closeModal();
  };

  // ================= DELETE =================

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    setRecords((prev) => prev.filter((record) => record.id !== id));
    setActiveMenu(null);
    setViewRecord(null);
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Student",
      "Branch",
      "Course",
      "Completion",
      "Trainer",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.student,
      record.branch,
      record.course,
      `${record.completion}%`,
      record.trainer,
      record.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-academic-progress.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const selectClass =
    "h-[38px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  // ================= RENDER =================

  return (
    <div
      className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      <div className="mx-auto max-w-[1600px]">

        {/* BREADCRUMB */}

        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">
            Academic Progress
          </span>
        </div>

        {/* PAGE HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Academic Progress
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Track coursework, completion and academic standing.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Progress Record
          </button>
        </div>

        {/* TABLE CONTAINER */}

        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* TOOLBAR */}

          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
            <div className="flex flex-col flex-wrap gap-2 sm:flex-row">

              {/* SEARCH */}

              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  placeholder="Search academic progress..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-[38px] w-full rounded-lg border border-slate-200 pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-[#27899F] sm:w-[320px]"
                />
              </div>

              {/* STATUS FILTER */}

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`${selectClass} w-full sm:w-[125px]`}
                >
                  <option value="All">All Statuses</option>
                  <option value="On Track">On Track</option>
                  <option value="Needs Support">Needs Support</option>
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>

              {/* BRANCH FILTER */}

              <div className="relative">
                <select
                  value={branchFilter}
                  onChange={(e) => {
                    setBranchFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`${selectClass} w-full sm:w-[140px]`}
                >
                  <option value="All">All Branches</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            {/* EXPORT */}

            <button
              onClick={handleExport}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Student
                  </th>

                  {/* SORTABLE BRANCH COLUMN */}

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBranchSort();
                      }}
                      className="flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#217C91]"
                      title="Sort branches"
                    >
                      Branch

                      {sortDirection === "none" && (
                        <ArrowUpDown size={13} />
                      )}

                      {sortDirection === "asc" && (
                        <ArrowUp size={13} className="text-[#217C91]" />
                      )}

                      {sortDirection === "desc" && (
                        <ArrowDown size={13} className="text-[#217C91]" />
                      )}
                    </button>
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Course
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Completion %
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Trainer
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Status
                  </th>

                  <th className="px-3 py-3.5 text-center text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {paginatedRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {record.student}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {record.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {record.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {record.completion}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {record.trainer}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={record.status} />
                    </td>

                    {/* ACTION MENU */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === record.id ? null : record.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === record.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewRecord(record);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(record)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Record
                          </button>

                          <button
                            onClick={() => handleDelete(record.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Record
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedRecords.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No academic progress records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredRecords.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredRecords.length
              )}{" "}
              of {filteredRecords.length}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((prev) => Math.max(1, prev - 1))
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
              </button>

              <span className="text-xs text-slate-500">
                Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages || totalPages === 0}
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(totalPages, prev + 1)
                  )
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}

        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Sample data · Changes last for this session only
        </p>
      </div>

      {/* ADD / EDIT MODAL */}

      <ProgressModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSave}
        editingRecord={editingRecord}
      />

      {/* VIEW DETAILS MODAL */}

      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Academic Progress Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Student academic information
                </p>
              </div>

              <button
                onClick={() => setViewRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Student", viewRecord.student],
                ["Branch", viewRecord.branch],
                ["Course", viewRecord.course],
                ["Completion", `${viewRecord.completion}%`],
                ["Trainer", viewRecord.trainer],
                ["Status", viewRecord.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                onClick={() => setViewRecord(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewRecord)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AcademicProgress;

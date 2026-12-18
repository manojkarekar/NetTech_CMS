/* eslint-disable react-hooks/set-state-in-effect */

import { useMemo, useState, useEffect } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

// ================= SAMPLE ADMISSION DATA =================

const initialAdmissions = [
  {
    id: 1,
    name: "Aarav Sharma",
    branch: "Thane",
    course: "Full Stack Development",
    source: "Walk-in",
    date: "16 Dec 2026",
    status: "In Review",
  },
  {
    id: 2,
    name: "Ishita Patel",
    branch: "Andheri",
    course: "Cyber Security",
    source: "Website",
    date: "14 Dec 2026",
    status: "Confirmed",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    branch: "Borivali",
    course: "Cloud Computing",
    source: "Walk-in",
    date: "12 Dec 2026",
    status: "Confirmed",
  },
  {
    id: 4,
    name: "Ananya Desai",
    branch: "Dadar",
    course: "Data Science",
    source: "Website",
    date: "10 Dec 2026",
    status: "Confirmed",
  },
  {
    id: 5,
    name: "Vedant Joshi",
    branch: "Navi Mumbai",
    course: "Digital Marketing",
    source: "Walk-in",
    date: "08 Dec 2026",
    status: "Confirmed",
  },
  {
    id: 6,
    name: "Meera Nair",
    branch: "Panvel",
    course: "Graphic Design",
    source: "Website",
    date: "06 Dec 2026",
    status: "In Review",
  },
];

const emptyForm = {
  name: "",
  branch: "Thane",
  course: "",
  source: "Website",
  date: "",
  status: "In Review",
};

// ================= ADMISSION MODAL =================

function AdmissionModal({
  show,
  onClose,
  onSave,
  editingAdmission,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingAdmission) {
      setForm({
        ...editingAdmission,
        date: "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingAdmission, show]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        {/* MODAL HEADER */}
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingAdmission
                ? "Edit Admission"
                : "Add New Admission"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Enter applicant and admission information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Applicant Name *
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter applicant name"
              className={inputClass}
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
                {[
                  "Thane",
                  "Andheri",
                  "Borivali",
                  "Dadar",
                  "Navi Mumbai",
                  "Panvel",
                ].map((branch) => (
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
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Course</option>
                {[
                  "Full Stack Development",
                  "Cyber Security",
                  "Cloud Computing",
                  "Data Science",
                  "Digital Marketing",
                  "Graphic Design",
                  "Python Programming",
                ].map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Admission Source
              </label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Website">Website</option>
                <option value="Walk-in">Walk-in</option>
                <option value="Referral">Referral</option>
                <option value="Social Media">Social Media</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Admission Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Admission Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="In Review">In Review</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* FOOTER BUTTONS */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
            >
              {editingAdmission
                ? "Save Changes"
                : "Add Admission"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const styles = {
    "In Review": "bg-[#FFF3DC] text-[#946316]",
    Confirmed: "bg-[#E7F5EF] text-[#176A50]",
    Rejected: "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN ADMISSIONS COMPONENT =================

function Admissions() {
  const [admissions, setAdmissions] = useState(initialAdmissions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const [showModal, setShowModal] = useState(false);
  const [editingAdmission, setEditingAdmission] = useState(null);
  const [viewAdmission, setViewAdmission] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  // ================= SEARCH AND FILTER =================

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((admission) => {
      const query = search.toLowerCase();

      const matchesSearch =
        admission.name.toLowerCase().includes(query) ||
        admission.branch.toLowerCase().includes(query) ||
        admission.course.toLowerCase().includes(query) ||
        admission.source.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        admission.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [admissions, search, statusFilter]);

  const totalPages = Math.ceil(
    filteredAdmissions.length / itemsPerPage
  );

  const paginatedAdmissions = filteredAdmissions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= MODAL HANDLERS =================

  const openAddModal = () => {
    setEditingAdmission(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (admission) => {
    setEditingAdmission(admission);
    setShowModal(true);
    setActiveMenu(null);
    setViewAdmission(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingAdmission(null);
  };

  // ================= ADD / UPDATE =================

  const handleSaveAdmission = (form) => {
    let formattedDate = form.date
      ? new Date(`${form.date}T00:00:00`).toLocaleDateString(
          "en-GB",
          {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }
        )
      : form.date || "Not set";

    if (editingAdmission) {
      setAdmissions((prev) =>
        prev.map((admission) =>
          admission.id === editingAdmission.id
            ? {
                ...admission,
                ...form,
                date: form.date
                  ? formattedDate
                  : editingAdmission.date,
              }
            : admission
        )
      );
    } else {
      const newAdmission = {
        ...form,
        id: Date.now(),
        date: formattedDate,
      };

      setAdmissions((prev) => [newAdmission, ...prev]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // ================= DELETE =================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this admission?"
    );

    if (!confirmed) return;

    setAdmissions((prev) =>
      prev.filter((admission) => admission.id !== id)
    );

    setActiveMenu(null);
    setViewAdmission(null);
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Applicant",
      "Branch",
      "Course",
      "Source",
      "Admission Date",
      "Status",
    ];

    const rows = filteredAdmissions.map((admission) => [
      admission.name,
      admission.branch,
      admission.course,
      admission.source,
      admission.date,
      admission.status,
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

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-admissions.csv";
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
            Admissions
          </span>
        </div>

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Admissions
            </h1>

            <p className="mt-1 text-xs text-slate-500">
              Track applications and confirmed admissions across the institute.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Admission
          </button>
        </div>

        {/* ADMISSIONS TABLE */}
        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* TOOLBAR */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">

            <div className="flex flex-col gap-2 sm:flex-row">

              {/* SEARCH */}
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  type="text"
                  placeholder="Search admissions..."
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
                  className={selectClass + " w-full sm:w-[110px]"}
                >
                  <option value="All">All Statuses</option>
                  <option value="In Review">In Review</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Rejected">Rejected</option>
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
                  {[
                    "Applicant",
                    "Branch",
                    "Course",
                    "Source",
                    "Admission Date",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {paginatedAdmissions.map((admission) => (
                  <tr
                    key={admission.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C] sm:px-3.5">
                      {admission.name}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {admission.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {admission.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {admission.source}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                      {admission.date}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={admission.status} />
                    </td>

                    {/* ACTIONS */}
                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === admission.id
                              ? null
                              : admission.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === admission.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewAdmission(admission);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(admission)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Admission
                          </button>

                          <button
                            onClick={() => handleDelete(admission.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Admission
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedAdmissions.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No admissions found. Try changing your search or filter.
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
              {filteredAdmissions.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredAdmissions.length
              )}{" "}
              of {filteredAdmissions.length}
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
                disabled={
                  currentPage >= totalPages || totalPages === 0
                }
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
      <AdmissionModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveAdmission}
        editingAdmission={editingAdmission}
      />

      {/* VIEW ADMISSION MODAL */}
      {viewAdmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Admission Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Applicant information
                </p>
              </div>

              <button
                onClick={() => setViewAdmission(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Applicant", viewAdmission.name],
                ["Branch", viewAdmission.branch],
                ["Course", viewAdmission.course],
                ["Source", viewAdmission.source],
                ["Admission Date", viewAdmission.date],
                ["Status", viewAdmission.status],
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
                onClick={() => setViewAdmission(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewAdmission)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Admission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admissions;

import { useEffect, useMemo, useState } from "react";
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
  Loader2,
  RefreshCw,
} from "lucide-react";

import admissionService from "../../../Services/admissionService";
import branchService from "../../../Services/branchService";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  branch_id: "",
  course_code: "",
  source: "Website",
  date: "",
  status: "In Review",
  notes: "",
};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

function getErrorMessage(error) {
  const data = error?.response?.data || error?.data;
  if (typeof data === "string") return data;
  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([field, msgs]) => {
        const text = Array.isArray(msgs) ? msgs.join(", ") : String(msgs);
        return `${field}: ${text}`;
      })
      .join("\n");
  }
  return error?.message || "Something went wrong.";
}

function unwrapList(res) {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.results)) return res.results;
  if (Array.isArray(res?.data)) return res.data;
  return [];
}

function formatDisplayDate(value) {
  if (!value) return "Not set";
  const parsed = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value
  );
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toInputDate(value) {
  if (!value) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}

// ================= ADMISSION MODAL =================

function AdmissionModal({
  show,
  onClose,
  onSave,
  saving,
  editingAdmission,
  courses,
  branches,
  metaLoading,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!show) return;

    if (editingAdmission) {
      const matchedBranch = branches.find(
        (b) =>
          String(b.id) ===
            String(editingAdmission.branch?.id ?? editingAdmission.branch ?? "") ||
          b.name === editingAdmission.branch_name
      );

      const matchedCourse = courses.find(
        (c) =>
          (c.code || c.course_code || "").toUpperCase() ===
            String(editingAdmission.course_code || "").toUpperCase() ||
          String(c.id) === String(editingAdmission.course ?? "")
      );

      setForm({
        name: editingAdmission.name || editingAdmission.applicant_name || "",
        email: editingAdmission.email || "",
        phone: editingAdmission.phone || "",
        branch_id: matchedBranch ? String(matchedBranch.id) : "",
        course_code:
          matchedCourse?.code ||
          matchedCourse?.course_code ||
          editingAdmission.course_code ||
          "",
        source: editingAdmission.source || "Website",
        date: toInputDate(
          editingAdmission.admission_date || editingAdmission.date
        ),
        status: editingAdmission.status || "In Review",
        notes: editingAdmission.notes || "",
      });
    } else {
      setForm({
        ...emptyForm,
        branch_id: branches[0] ? String(branches[0].id) : "",
      });
    }
  }, [editingAdmission, show, courses, branches]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingAdmission ? "Edit Admission" : "Add New Admission"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter applicant and admission information.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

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
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="applicant@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch *
              </label>
              <select
                name="branch_id"
                value={form.branch_id}
                onChange={handleChange}
                className={inputClass}
                disabled={metaLoading}
                required
              >
                <option value="">
                  {metaLoading ? "Loading branches..." : "Select Branch"}
                </option>
                {branches.map((branch) => (
                  <option key={branch.id} value={String(branch.id)}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course *
              </label>
              <select
                name="course_code"
                value={form.course_code}
                onChange={handleChange}
                className={inputClass}
                disabled={metaLoading}
                required
              >
                <option value="">
                  {metaLoading ? "Loading courses..." : "Select Course"}
                </option>
                {courses.map((course) => {
                  const code = course.code || course.course_code || "";
                  return (
                    <option key={course.id} value={code}>
                      {course.name} {code ? `(${code})` : ""}
                    </option>
                  );
                })}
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

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Notes
            </label>
            <textarea
              name="notes"
              rows={2}
              value={form.notes}
              onChange={handleChange}
              placeholder="Optional remarks..."
              className={inputClass}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving || metaLoading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A] disabled:opacity-50"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editingAdmission ? "Save Changes" : "Add Admission"}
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
  const [admissions, setAdmissions] = useState([]);
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [metaLoading, setMetaLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const [showModal, setShowModal] = useState(false);
  const [editingAdmission, setEditingAdmission] = useState(null);
  const [viewAdmission, setViewAdmission] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const loadAll = async () => {
    setError("");
    setLoading(true);
    setMetaLoading(true);
    try {
      const [admissionsRes, coursesRes, branchesRes] = await Promise.all([
        admissionService.getAdmissions(),
        admissionService.getCourses(),
        branchService.getBranches().catch(() => admissionService.getBranches()),
      ]);
      setAdmissions(unwrapList(admissionsRes));
      setCourses(unwrapList(coursesRes));
      setBranches(unwrapList(branchesRes));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setMetaLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const getBranchLabel = (item) =>
    item.branch_name ||
    item.branch?.name ||
    branches.find((b) => String(b.id) === String(item.branch))?.name ||
    "—";

  const getCourseLabel = (item) =>
    item.course_name ||
    courses.find(
      (c) =>
        (c.code || c.course_code || "").toUpperCase() ===
        String(item.course_code || "").toUpperCase()
    )?.name ||
    item.course_code ||
    "—";

  const filteredAdmissions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return admissions.filter((admission) => {
      const name = (admission.name || admission.applicant_name || "").toLowerCase();
      const branch = getBranchLabel(admission).toLowerCase();
      const course = getCourseLabel(admission).toLowerCase();
      const code = String(admission.course_code || "").toLowerCase();
      const source = String(admission.source || "").toLowerCase();

      const matchesSearch =
        !query ||
        name.includes(query) ||
        branch.includes(query) ||
        course.includes(query) ||
        code.includes(query) ||
        source.includes(query);

      const matchesStatus =
        statusFilter === "All" || admission.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [admissions, search, statusFilter, courses, branches]);

  const totalPages = Math.ceil(filteredAdmissions.length / itemsPerPage);
  const paginatedAdmissions = filteredAdmissions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  const handleSaveAdmission = async (form) => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        branch: Number(form.branch_id),
        course_code: form.course_code.trim().toUpperCase(),
        source: form.source,
        status: form.status,
        notes: form.notes.trim(),
      };
      if (form.date) {
        payload.admission_date = form.date;
      }

      if (editingAdmission) {
        await admissionService.updateAdmission(editingAdmission.id, payload);
      } else {
        await admissionService.createAdmission(payload);
      }

      const fresh = await admissionService.getAdmissions();
      setAdmissions(unwrapList(fresh));
      setCurrentPage(1);
      closeModal();
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (admission, status) => {
    try {
      await admissionService.updateStatus(admission.id, status);
      setAdmissions((prev) =>
        prev.map((item) =>
          item.id === admission.id ? { ...item, status } : item
        )
      );
      setActiveMenu(null);
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this admission?")) {
      return;
    }
    try {
      await admissionService.deleteAdmission(id);
      setAdmissions((prev) => prev.filter((item) => item.id !== id));
      setActiveMenu(null);
      setViewAdmission(null);
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  const handleExport = () => {
    const headers = [
      "Applicant",
      "Branch",
      "Course",
      "Course Code",
      "Source",
      "Admission Date",
      "Status",
    ];
    const rows = filteredAdmissions.map((admission) => [
      admission.name || admission.applicant_name || "",
      getBranchLabel(admission),
      getCourseLabel(admission),
      admission.course_code || "",
      admission.source || "",
      formatDisplayDate(admission.admission_date || admission.date),
      admission.status || "",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nettech-admissions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const selectClass =
    "h-[38px] appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-8 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  return (
    <div
      className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7"
      onClick={() => activeMenu && setActiveMenu(null)}
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">Admissions</span>
        </div>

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
            type="button"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Admission
          </button>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
            <span className="whitespace-pre-wrap">{error}</span>
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-1.5 font-semibold"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2 sm:flex-row">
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

              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`${selectClass} w-full sm:w-[130px]`}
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

            <button
              type="button"
              onClick={handleExport}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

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
                {loading ? (
                  <tr>
                    <td colSpan="7" className="px-4 py-12 text-center">
                      <div className="inline-flex items-center gap-2 text-xs text-slate-500">
                        <Loader2 size={16} className="animate-spin" />
                        Loading admissions...
                      </div>
                    </td>
                  </tr>
                ) : paginatedAdmissions.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No admissions found. Try changing your search or filter.
                    </td>
                  </tr>
                ) : (
                  paginatedAdmissions.map((admission) => (
                    <tr
                      key={admission.id}
                      className="transition hover:bg-[#F8FAFA]"
                    >
                      <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C] sm:px-3.5">
                        {admission.name || admission.applicant_name}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {getBranchLabel(admission)}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        <div>{getCourseLabel(admission)}</div>
                        {admission.course_code && (
                          <div className="text-[10px] text-slate-400">
                            {admission.course_code}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {admission.source}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                        {formatDisplayDate(
                          admission.admission_date || admission.date
                        )}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={admission.status} />
                      </td>
                      <td className="relative px-3 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === admission.id ? null : admission.id
                            );
                          }}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {activeMenu === admission.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setViewAdmission(admission);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} />
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(admission)}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Pencil size={14} />
                              Edit Admission
                            </button>

                            {admission.status !== "Confirmed" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuickStatus(admission, "Confirmed")
                                }
                                className="flex w-full items-center gap-2 px-3 py-2 text-xs text-emerald-700 hover:bg-emerald-50"
                              >
                                Confirm Admission
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDelete(admission.id)}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} />
                              Delete Admission
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredAdmissions.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(currentPage * itemsPerPage, filteredAdmissions.length)}{" "}
              of {filteredAdmissions.length}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={15} />
              </button>

              <span className="text-xs text-slate-500">
                Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage >= totalPages || totalPages === 0}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AdmissionModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveAdmission}
        saving={saving}
        editingAdmission={editingAdmission}
        courses={courses}
        branches={branches}
        metaLoading={metaLoading}
      />

      {viewAdmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setViewAdmission(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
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
                type="button"
                onClick={() => setViewAdmission(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                [
                  "Applicant",
                  viewAdmission.name || viewAdmission.applicant_name,
                ],
                ["Email", viewAdmission.email || "—"],
                ["Phone", viewAdmission.phone || "—"],
                ["Branch", getBranchLabel(viewAdmission)],
                ["Course", getCourseLabel(viewAdmission)],
                ["Course Code", viewAdmission.course_code || "—"],
                ["Source", viewAdmission.source],
                [
                  "Admission Date",
                  formatDisplayDate(
                    viewAdmission.admission_date || viewAdmission.date
                  ),
                ],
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
                type="button"
                onClick={() => setViewAdmission(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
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
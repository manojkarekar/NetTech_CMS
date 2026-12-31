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

import leadService from "../../../Services/leadService";
import branchService from "../../../Services/branchService";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  branch_id: "",
  course_code: "",
  source: "Website",
  date: "",
  status: "New",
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

// ================= LEAD MODAL =================

function LeadModal({
  show,
  onClose,
  onSave,
  saving,
  editingLead,
  courses,
  branches,
  metaLoading,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!show) return;

    if (editingLead) {
      const matchedBranch = branches.find(
        (b) =>
          String(b.id) ===
            String(editingLead.branch?.id ?? editingLead.branch ?? "") ||
          b.name === editingLead.branch_name
      );

      const matchedCourse = courses.find(
        (c) =>
          (c.code || c.course_code || "").toUpperCase() ===
            String(editingLead.course_code || "").toUpperCase() ||
          String(c.id) === String(editingLead.course ?? "")
      );

      setForm({
        name: editingLead.name || "",
        email: editingLead.email || "",
        phone: editingLead.phone || "",
        branch_id: matchedBranch ? String(matchedBranch.id) : "",
        course_code:
          matchedCourse?.code ||
          matchedCourse?.course_code ||
          editingLead.course_code ||
          "",
        source: editingLead.source || "Website",
        date: toInputDate(editingLead.enquiry_date || editingLead.date),
        status: editingLead.status || "New",
        notes: editingLead.notes || "",
      });
    } else {
      setForm({
        ...emptyForm,
        branch_id: branches[0] ? String(branches[0].id) : "",
      });
    }
  }, [editingLead, show, courses, branches]);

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
              {editingLead ? "Edit Lead" : "Add New Lead"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter prospect and enquiry information.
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
              Prospect Name *
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter prospect name"
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="prospect@example.com"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Contact Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter contact number"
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
                Interested Course *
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
                Lead Source
              </label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Website">Website</option>
                <option value="Referral">Referral</option>
                <option value="Walk-in">Walk-in</option>
                <option value="Social Media">Social Media</option>
                <option value="Advertisement">Advertisement</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Enquiry Date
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
                Lead Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="New">New</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Converted">Converted</option>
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
              {editingLead ? "Save Changes" : "Add Lead"}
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
    New: "bg-[#EAF0F5] text-[#536879]",
    "Follow-up": "bg-[#FFF3DC] text-[#946316]",
    Converted: "bg-[#E7F5EF] text-[#176A50]",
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

// ================= MAIN LEADS COMPONENT =================

function LeadsEnquiries() {
  const [leads, setLeads] = useState([]);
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
  const [editingLead, setEditingLead] = useState(null);
  const [viewLead, setViewLead] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const loadAll = async () => {
    setError("");
    setLoading(true);
    setMetaLoading(true);
    try {
      const [leadsRes, coursesRes, branchesRes] = await Promise.all([
        leadService.getLeads(),
        leadService.getCourses(),
        branchService.getBranches().catch(() => leadService.getBranches()),
      ]);
      setLeads(unwrapList(leadsRes));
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

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const name = String(lead.name || "").toLowerCase();
      const email = String(lead.email || "").toLowerCase();
      const branch = getBranchLabel(lead).toLowerCase();
      const course = getCourseLabel(lead).toLowerCase();
      const code = String(lead.course_code || "").toLowerCase();
      const source = String(lead.source || "").toLowerCase();

      const matchesSearch =
        !query ||
        name.includes(query) ||
        email.includes(query) ||
        branch.includes(query) ||
        course.includes(query) ||
        code.includes(query) ||
        source.includes(query);

      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, statusFilter, courses, branches]);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openAddModal = () => {
    setEditingLead(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (lead) => {
    setEditingLead(lead);
    setShowModal(true);
    setActiveMenu(null);
    setViewLead(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLead(null);
  };

  const handleSaveLead = async (form) => {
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
        payload.enquiry_date = form.date;
      }

      if (editingLead) {
        await leadService.updateLead(editingLead.id, payload);
      } else {
        await leadService.createLead(payload);
      }

      const fresh = await leadService.getLeads();
      setLeads(unwrapList(fresh));
      setCurrentPage(1);
      closeModal();
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (lead, status) => {
    try {
      await leadService.updateStatus(lead.id, status);
      setLeads((prev) =>
        prev.map((item) =>
          item.id === lead.id ? { ...item, status } : item
        )
      );
      setActiveMenu(null);
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) {
      return;
    }
    try {
      await leadService.deleteLead(id);
      setLeads((prev) => prev.filter((item) => item.id !== id));
      setActiveMenu(null);
      setViewLead(null);
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  const handleExport = () => {
    const headers = [
      "Prospect",
      "Email",
      "Contact",
      "Branch",
      "Interested Course",
      "Course Code",
      "Source",
      "Date",
      "Status",
    ];
    const rows = filteredLeads.map((lead) => [
      lead.name || "",
      lead.email || "",
      lead.phone || "",
      getBranchLabel(lead),
      getCourseLabel(lead),
      lead.course_code || "",
      lead.source || "",
      formatDisplayDate(lead.enquiry_date || lead.date),
      lead.status || "",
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
    link.download = "nettech-leads-enquiries.csv";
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
          <span className="font-semibold text-slate-800">
            Leads & Enquiries
          </span>
        </div>

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Leads & Enquiries
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Track enquiries, follow-ups and lead conversions.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Lead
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
                  placeholder="Search leads & enquiries..."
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
                  <option value="New">New</option>
                  <option value="Follow-up">Follow-up</option>
                  <option value="Converted">Converted</option>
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
            <table className="w-full min-w-[1100px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Prospect",
                    "Contact",
                    "Branch",
                    "Interested Course",
                    "Source",
                    "Date",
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
                    <td colSpan="8" className="px-4 py-12 text-center">
                      <div className="inline-flex items-center gap-2 text-xs text-slate-500">
                        <Loader2 size={16} className="animate-spin" />
                        Loading leads...
                      </div>
                    </td>
                  </tr>
                ) : paginatedLeads.length === 0 ? (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No leads found. Try changing your search or filter.
                    </td>
                  </tr>
                ) : (
                  paginatedLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="transition hover:bg-[#F8FAFA]"
                    >
                      <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                        {lead.name}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {lead.email}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {getBranchLabel(lead)}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        <div>{getCourseLabel(lead)}</div>
                        {lead.course_code && (
                          <div className="text-[10px] text-slate-400">
                            {lead.course_code}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {lead.source}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                        {formatDisplayDate(lead.enquiry_date || lead.date)}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={lead.status} />
                      </td>
                      <td className="relative px-3 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === lead.id ? null : lead.id
                            );
                          }}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {activeMenu === lead.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setViewLead(lead);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} />
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(lead)}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Pencil size={14} />
                              Edit Lead
                            </button>

                            {lead.status !== "Converted" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuickStatus(lead, "Converted")
                                }
                                className="flex w-full items-center gap-2 px-3 py-2 text-xs text-emerald-700 hover:bg-emerald-50"
                              >
                                Mark Converted
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDelete(lead.id)}
                              className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} />
                              Delete Lead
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
              {filteredLeads.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(currentPage * itemsPerPage, filteredLeads.length)} of{" "}
              {filteredLeads.length}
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

      <LeadModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveLead}
        saving={saving}
        editingLead={editingLead}
        courses={courses}
        branches={branches}
        metaLoading={metaLoading}
      />

      {viewLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setViewLead(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Lead Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Prospect information
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewLead(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Prospect", viewLead.name],
                ["Email", viewLead.email],
                ["Contact", viewLead.phone],
                ["Branch", getBranchLabel(viewLead)],
                ["Interested Course", getCourseLabel(viewLead)],
                ["Course Code", viewLead.course_code || "—"],
                ["Source", viewLead.source],
                [
                  "Date",
                  formatDisplayDate(viewLead.enquiry_date || viewLead.date),
                ],
                ["Status", viewLead.status],
                ["Notes", viewLead.notes || "—"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {value || "Not provided"}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={() => setViewLead(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => openEditModal(viewLead)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadsEnquiries;
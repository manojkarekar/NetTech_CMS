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

// ================= SAMPLE LEADS DATA =================

const initialLeads = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    branch: "Thane",
    course: "Full Stack Development",
    source: "Website",
    date: "16 Dec 2026",
    status: "New",
  },
  {
    id: 2,
    name: "Ishita Patel",
    email: "ishita.patel@example.com",
    phone: "9876543211",
    branch: "Andheri",
    course: "Cyber Security",
    source: "Referral",
    date: "14 Dec 2026",
    status: "Follow-up",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    email: "rohan.mehta@example.com",
    phone: "9876543212",
    branch: "Borivali",
    course: "Cloud Computing",
    source: "Website",
    date: "12 Dec 2026",
    status: "Converted",
  },
  {
    id: 4,
    name: "Ananya Desai",
    email: "ananya.desai@example.com",
    phone: "9876543213",
    branch: "Dadar",
    course: "Data Science",
    source: "Referral",
    date: "10 Dec 2026",
    status: "New",
  },
  {
    id: 5,
    name: "Vedant Joshi",
    email: "vedant.joshi@example.com",
    phone: "9876543214",
    branch: "Navi Mumbai",
    course: "Digital Marketing",
    source: "Website",
    date: "08 Dec 2026",
    status: "Follow-up",
  },
  {
    id: 6,
    name: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "9876543215",
    branch: "Panvel",
    course: "Graphic Design",
    source: "Referral",
    date: "06 Dec 2026",
    status: "Converted",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  branch: "Thane",
  course: "",
  source: "Website",
  date: "",
  status: "New",
};

// ================= LEAD MODAL =================

function LeadModal({ show, onClose, onSave, editingLead }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingLead) {
      setForm({
        ...editingLead,
        date: "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingLead, show]);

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
              {editingLead ? "Edit Lead" : "Add New Lead"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Enter prospect and enquiry information.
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
                Branch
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
                Interested Course *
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
  const [leads, setLeads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  const [showModal, setShowModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [viewLead, setViewLead] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  // ================= SEARCH AND FILTER =================

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const query = search.toLowerCase();

      const matchesSearch =
        lead.name.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.branch.toLowerCase().includes(query) ||
        lead.course.toLowerCase().includes(query) ||
        lead.source.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, statusFilter]);

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= MODAL HANDLERS =================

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

  // ================= ADD / UPDATE LEAD =================

  const handleSaveLead = (form) => {
    const formattedDate = form.date
      ? new Date(`${form.date}T00:00:00`).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "Not set";

    if (editingLead) {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === editingLead.id
            ? {
                ...lead,
                ...form,
                date: form.date ? formattedDate : editingLead.date,
              }
            : lead
        )
      );
    } else {
      const newLead = {
        ...form,
        id: Date.now(),
        date: formattedDate,
      };

      setLeads((prev) => [newLead, ...prev]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // ================= DELETE LEAD =================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (!confirmed) return;

    setLeads((prev) => prev.filter((lead) => lead.id !== id));

    setActiveMenu(null);
    setViewLead(null);
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Prospect",
      "Email",
      "Contact",
      "Branch",
      "Interested Course",
      "Source",
      "Date",
      "Status",
    ];

    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.email,
      lead.phone,
      lead.branch,
      lead.course,
      lead.source,
      lead.date,
      lead.status,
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
    link.download = "nettech-leads-enquiries.csv";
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
            Leads & Enquiries
          </span>
        </div>

        {/* PAGE HEADER */}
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
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Lead
          </button>
        </div>

        {/* LEADS TABLE */}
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
                  placeholder="Search leads & enquiries..."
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
                {paginatedLeads.map((lead) => (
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
                      {lead.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {lead.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {lead.source}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                      {lead.date}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={lead.status} />
                    </td>

                    {/* ACTIONS */}
                    <td className="relative px-3 py-3.5 text-center">
                      <button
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
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewLead(lead);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(lead)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Lead
                          </button>

                          <button
                            onClick={() => handleDelete(lead.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Lead
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedLeads.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No leads found. Try changing your search or filter.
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
              {filteredLeads.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredLeads.length
              )}{" "}
              of {filteredLeads.length}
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

      {/* ADD / EDIT LEAD MODAL */}
      <LeadModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveLead}
        editingLead={editingLead}
      />

      {/* VIEW LEAD MODAL */}
      {viewLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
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
                ["Branch", viewLead.branch],
                ["Interested Course", viewLead.course],
                ["Source", viewLead.source],
                ["Date", viewLead.date],
                ["Status", viewLead.status],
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
                onClick={() => setViewLead(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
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

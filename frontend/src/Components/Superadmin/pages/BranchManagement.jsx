
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  createBranchRequest,
  deleteBranchRequest,
  listBranchesRequest,
  updateBranchRequest,
} from "../../../features/auth/api/authApi";

// ================= FORM DEFAULTS =================

const emptyForm = {
  name: "",
  code: "",
  manager: "",
  managerEmail: "",
  managerPhone: "",
  students: 0,
  employees: 0,
  revenue: 0,
  status: "Active",
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// ================= MAIN COMPONENT =================

function BranchManagement() {
  const [branches, setBranches] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [viewBranch, setViewBranch] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    let active = true;
    listBranchesRequest()
      .then((apiBranches) => {
        if (!active || !Array.isArray(apiBranches)) return;
        const mapped = apiBranches.map((b) => ({
          id: b.id,
          name: b.name,
          code: b.code,
          manager: b.manager || "Unassigned",
          managerEmail: b.manager_email_display || "",
          students: 0,
          employees: 0,
          revenue: 0,
          status: b.status === "INACTIVE" ? "Inactive" : "Active",
          isApi: true,
        }));
        setBranches(mapped);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const itemsPerPage = 6;

  // ================= SEARCH AND FILTER =================

  const filteredBranches = useMemo(() => {
    return branches.filter((branch) => {
      const query = search.toLowerCase();

      const matchesSearch =
        branch.name.toLowerCase().includes(query) ||
        branch.code.toLowerCase().includes(query) ||
        branch.manager.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || branch.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [branches, search, statusFilter]);

  const totalPages = Math.ceil(
    filteredBranches.length / itemsPerPage
  );

  const paginatedBranches = filteredBranches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= MODAL HANDLERS =================

  const openAddModal = () => {
    setEditingBranch(null);
    setForm(emptyForm);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (branch) => {
    setEditingBranch(branch);
    setForm({
      ...emptyForm,
      ...branch,
      managerEmail: branch.managerEmail || "",
      managerPhone: branch.managerPhone || "",
    });
    setShowModal(true);
    setActiveMenu(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBranch(null);
    setForm(emptyForm);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        ["students", "employees", "revenue"].includes(name)
          ? Number(value)
          : value,
    }));
  };

  // ================= ADD / UPDATE BRANCH =================

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });
    setSubmitting(true);

    const payload = {
      name: form.name.trim(),
      code: form.code.trim().toUpperCase(),
      status: form.status === "Inactive" ? "INACTIVE" : "ACTIVE",
      manager_name: form.manager.trim(),
      manager_email: form.managerEmail.trim(),
      manager_phone: form.managerPhone.trim(),
    };

    try {
      if (editingBranch) {
        if (editingBranch.isApi) {
          const updated = await updateBranchRequest(editingBranch.id, payload);
          setBranches((prev) =>
            prev.map((branch) =>
              branch.id === editingBranch.id
                ? {
                    ...branch,
                    ...form,
                    code: updated.code,
                    manager: updated.manager || form.manager,
                    managerEmail: updated.manager_email_display || form.managerEmail,
                  }
                : branch
            )
          );
        } else {
          setBranches((prev) =>
            prev.map((branch) =>
              branch.id === editingBranch.id ? { ...branch, ...form } : branch
            )
          );
        }
        setFeedback({ type: "success", message: `Branch "${payload.name}" updated.` });
      } else {
        const created = await createBranchRequest(payload);
        const newBranch = {
          ...form,
          id: created.id,
          code: created.code,
          manager: created.manager || form.manager,
          managerEmail: created.manager_email_display || form.managerEmail,
          isApi: true,
        };
        setBranches((prev) => {
          const withoutSample = prev.some((b) => b.isApi) ? prev : [];
          return [newBranch, ...withoutSample];
        });
        setCurrentPage(1);
        setFeedback({
          type: "success",
          message: payload.manager_email
            ? `Branch "${created.name}" created and welcome email sent to ${payload.manager_email} (default password: manager@123).`
            : `Branch "${created.name}" created.`,
        });
      }
      closeModal();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Could not save branch. Please check your inputs.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ================= DELETE BRANCH =================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this branch?"
    );

    if (!confirmed) return;

    const target = branches.find((b) => b.id === id);
    if (target?.isApi) {
      try {
        await deleteBranchRequest(id);
      } catch (err) {
        setFeedback({ type: "error", message: err.message || "Failed to delete branch." });
        return;
      }
    }

    setBranches((prev) =>
      prev.filter((branch) => branch.id !== id)
    );

    setActiveMenu(null);
    setViewBranch(null);
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Branch Name",
      "Branch Code",
      "Branch Manager",
      "Total Students",
      "Total Employees",
      "Monthly Revenue",
      "Status",
    ];

    const rows = filteredBranches.map((branch) => [
      branch.name,
      branch.code,
      branch.manager,
      branch.students,
      branch.employees,
      branch.revenue,
      branch.status,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-branches.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ================= STYLES =================

  const inputClass =
    "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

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
            Branch Management
          </span>
        </div>

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Branch Management
            </h1>

            <p className="mt-1 text-xs text-slate-500">
              Manage institute locations, branch leadership and performance.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add New Branch
          </button>
        </div>

        {feedback.message && (
          <div
            className={`mb-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
              feedback.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === "error" ? (
                <AlertCircle size={16} />
              ) : (
                <CheckCircle2 size={16} />
              )}
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback({ type: "", message: "" })}
              className="text-current opacity-70 hover:opacity-100"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* BRANCH TABLE CONTAINER */}
        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* SEARCH, FILTER AND EXPORT */}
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
                  placeholder="Search branches..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-[38px] w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#27899F] sm:w-[320px]"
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
                  className="h-[38px] w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F] sm:w-[110px]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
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
            <table className="w-full min-w-[950px] border-collapse text-left">

              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Branch Name",
                    "Branch Code",
                    "Branch Manager",
                    "Total Students",
                    "Total Employees",
                    "Monthly Revenue",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-4"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {paginatedBranches.map((branch) => (
                  <tr
                    key={branch.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C] sm:px-4">
                      {branch.name}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {branch.code}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {branch.manager}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {branch.students.toLocaleString("en-IN")}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {branch.employees}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {formatCurrency(branch.revenue)}
                    </td>

                    <td className="px-3 py-3.5 sm:px-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold ${
                          branch.status === "Active"
                            ? "bg-[#E6F5EF] text-[#176A50]"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            branch.status === "Active"
                              ? "bg-[#176A50]"
                              : "bg-red-500"
                          }`}
                        />
                        {branch.status}
                      </span>
                    </td>

                    {/* ACTION MENU */}
                    <td className="relative px-3 py-3.5 text-center sm:px-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === branch.id
                              ? null
                              : branch.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 transition hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === branch.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewBranch(branch);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(branch)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Branch
                          </button>

                          <button
                            onClick={() => handleDelete(branch.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Branch
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedBranches.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No branches found.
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
              {filteredBranches.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredBranches.length
              )}{" "}
              of {filteredBranches.length}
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

      {/* ================= ADD / EDIT MODAL ================= */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  {editingBranch ? "Edit Branch" : "Add New Branch"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the branch information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="Enter branch name"
                    className={inputClass + " mt-1.5"}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Code *
                  </label>
                  <input
                    name="code"
                    value={form.code}
                    onChange={handleInputChange}
                    placeholder="Example: THN"
                    className={inputClass + " mt-1.5"}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Manager *
                  </label>
                  <input
                    name="manager"
                    value={form.manager}
                    onChange={handleInputChange}
                    placeholder="Manager name"
                    className={inputClass + " mt-1.5"}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Manager Email *
                  </label>
                  <input
                    type="email"
                    name="managerEmail"
                    value={form.managerEmail}
                    onChange={handleInputChange}
                    placeholder="manager@nettechindia.in"
                    className={inputClass + " mt-1.5"}
                    required={!editingBranch}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Manager Phone
                  </label>
                  <input
                    type="tel"
                    name="managerPhone"
                    value={form.managerPhone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className={inputClass + " mt-1.5"}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Total Students
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="students"
                    value={form.students}
                    onChange={handleInputChange}
                    className={inputClass + " mt-1.5"}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Total Employees
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="employees"
                    value={form.employees}
                    onChange={handleInputChange}
                    className={inputClass + " mt-1.5"}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Monthly Revenue (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="revenue"
                    value={form.revenue}
                    onChange={handleInputChange}
                    className={inputClass + " mt-1.5"}
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleInputChange}
                    className={inputClass + " mt-1.5"}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A] disabled:opacity-60"
                >
                  {submitting
                    ? "Saving..."
                    : editingBranch
                    ? "Save Changes"
                    : "Create Branch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= VIEW BRANCH MODAL ================= */}

      {viewBranch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-[#203D4C]">
                  Branch Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Branch information
                </p>
              </div>

              <button
                onClick={() => setViewBranch(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Branch Name", viewBranch.name],
                ["Branch Code", viewBranch.code],
                ["Branch Manager", viewBranch.manager],
                ["Total Students", viewBranch.students],
                ["Total Employees", viewBranch.employees],
                ["Monthly Revenue", formatCurrency(viewBranch.revenue)],
                ["Status", viewBranch.status],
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

            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                onClick={() => setViewBranch(null)}
                className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BranchManagement;

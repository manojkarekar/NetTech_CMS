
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
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  listBranchesRequest,
  listUsersByRoleRequest,
  provisionRoleForBranch,
} from "../../../features/auth/api/authApi";

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const emptyForm = {
  employee: "",
  email: "",
  department: "Human Resources",
  branch: "Thane",
  designation: "HR Manager",
  attendance: "Present",
  status: "Active",
};

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-[#E7F5EF] text-[#176A50]",
    Inactive: "bg-[#FCEAEA] text-[#B42318]",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= ADD / EDIT MODAL =================

function HRManagerModal({ show, onClose, onSave, editingManager, branchOptions }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (show && !editingManager && branchOptions?.length > 0) {
      setForm((prev) =>
        branchOptions.some((b) => b.name === prev.branch)
          ? prev
          : { ...prev, branch: branchOptions[0].name }
      );
    }
  }, [show, editingManager, branchOptions]);

  if (!show) return null;

  // Form values are initialized when the modal is opened.
  const currentForm = editingManager
    ? { ...editingManager }
    : form;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(editingManager ? currentForm : form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingManager ? "Edit HR Manager" : "Add HR Manager"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage HR manager information and branch assignments.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Employee Name *
              </label>
              <input
                name="employee"
                defaultValue={editingManager?.employee || ""}
                onChange={handleChange}
                placeholder="Enter employee name"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#27899F]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                defaultValue={editingManager?.email || ""}
                onChange={handleChange}
                placeholder="hr@nettechindia.in"
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#27899F]"
                required={!editingManager}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Department
              </label>
              <select
                name="department"
                defaultValue={editingManager?.department || "Human Resources"}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
              >
                <option>Human Resources</option>
                <option>Administration</option>
                <option>Operations</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch *
              </label>
              <select
                name="branch"
                value={form.branch}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
              >
                {(branchOptions && branchOptions.length > 0
                  ? branchOptions.map((b) => b.name)
                  : branches
                ).map((branch) => (
                  <option key={branch}>{branch}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Designation
              </label>
              <select
                name="designation"
                defaultValue={editingManager?.designation || "HR Manager"}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
              >
                <option>HR Manager</option>
                <option>Senior HR Manager</option>
                <option>HR Executive</option>
                <option>HR Assistant</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Attendance
              </label>
              <select
                name="attendance"
                defaultValue={editingManager?.attendance || "Present"}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
              >
                <option>Present</option>
                <option>Absent</option>
                <option>On Leave</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Status
              </label>
              <select
                name="status"
                defaultValue={editingManager?.status || "Active"}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
              >
                <option>Active</option>
                <option>Inactive</option>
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
              {editingManager ? "Save Changes" : "Add HR Manager"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= MAIN COMPONENT =================

function HR() {
  const [managers, setManagers] = useState([]);
  const [apiBranches, setApiBranches] = useState([]);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingManager, setEditingManager] = useState(null);
  const [viewManager, setViewManager] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  useEffect(() => {
    let active = true;
    Promise.all([listBranchesRequest(), listUsersByRoleRequest(["HR"])])
      .then(([branchList, hrUsers]) => {
        if (!active) return;
        if (Array.isArray(branchList)) setApiBranches(branchList);
        setManagers(
          hrUsers.map((u) => ({
            id: u.id,
            employee: u.full_name || u.email,
            email: u.email,
            department: "Human Resources",
            branch: u.roles?.[0]?.branch_name || "Unassigned",
            designation: u.roles?.[0]?.role_name || "HR Manager",
            attendance: "Present",
            status: u.is_active ? "Active" : "Inactive",
          }))
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // SEARCH, FILTER AND SORT

  const filteredManagers = useMemo(() => {
    let result = managers.filter((manager) => {
      const query = search.toLowerCase();

      const matchesSearch =
        manager.employee.toLowerCase().includes(query) ||
        manager.department.toLowerCase().includes(query) ||
        manager.branch.toLowerCase().includes(query) ||
        manager.designation.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || manager.status === statusFilter;

      const matchesBranch =
        branchFilter === "All" || manager.branch === branchFilter;

      return matchesSearch && matchesStatus && matchesBranch;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [managers, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredManagers.length / itemsPerPage);

  const paginatedManagers = filteredManagers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // BRANCH SORT

  const handleBranchSort = () => {
    setSortDirection((prev) => {
      if (prev === "none") return "asc";
      if (prev === "asc") return "desc";
      return "none";
    });

    setCurrentPage(1);
  };

  // ADD / EDIT

  const openAddModal = () => {
    setEditingManager(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (manager) => {
    setEditingManager(manager);
    setShowModal(true);
    setActiveMenu(null);
    setViewManager(null);
  };

  const handleSave = async (form) => {
    setFeedback({ type: "", message: "" });

    if (editingManager) {
      setManagers((prev) =>
        prev.map((manager) =>
          manager.id === editingManager.id
            ? { ...manager, ...form }
            : manager
        )
      );
      setShowModal(false);
      setEditingManager(null);
      return;
    }

    try {
      const res = await provisionRoleForBranch({
        branches: apiBranches,
        branchName: form.branch,
        email: form.email,
        fullName: form.employee,
        roleCode: "HR",
      });
      setFeedback({ type: res.ok ? "success" : "error", message: res.message });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "HR Manager added to list, but failed to send welcome email.",
      });
    }

    setManagers((prev) => [
      { ...form, id: Date.now() },
      ...prev,
    ]);
    setCurrentPage(1);
    setShowModal(false);
    setEditingManager(null);
  };

  // DELETE

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this HR manager?")) {
      return;
    }

    setManagers((prev) => prev.filter((manager) => manager.id !== id));
    setActiveMenu(null);
    setViewManager(null);
  };

  // CSV EXPORT

  const handleExport = () => {
    const headers = [
      "Employee",
      "Department",
      "Branch",
      "Designation",
      "Attendance",
      "Status",
    ];

    const rows = filteredManagers.map((manager) => [
      manager.employee,
      manager.department,
      manager.branch,
      manager.designation,
      manager.attendance,
      manager.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "nettech-hr-management.csv";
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

        {/* BREADCRUMB */}

        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">
            HR Management
          </span>
        </div>

        {/* HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              HR Management
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage HR managers, staffing assignments and attendance.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add HR Manager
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
              {feedback.type === "error" ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>{feedback.message}</span>
            </div>
            <button type="button" onClick={() => setFeedback({ type: "", message: "" })}>
              <X size={14} />
            </button>
          </div>
        )}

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
                  placeholder="Search hr management..."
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
                  className={`${selectClass} w-full sm:w-[110px]`}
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

          {/* HR MANAGEMENT TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Employee
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Department
                  </th>

                  {/* SORTABLE BRANCH */}

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    <button
                      onClick={handleBranchSort}
                      className="flex items-center gap-1.5 whitespace-nowrap hover:text-[#217C91]"
                      title="Sort by branch"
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
                    Designation
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Attendance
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
                {paginatedManagers.map((manager) => (
                  <tr
                    key={manager.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {manager.employee}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {manager.department}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {manager.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {manager.designation}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {manager.attendance}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={manager.status} />
                    </td>

                    {/* ACTION MENU */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === manager.id ? null : manager.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === manager.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewManager(manager);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(manager)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit HR Manager
                          </button>

                          <button
                            onClick={() => handleDelete(manager.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedManagers.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No HR managers found.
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
              {filteredManagers.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredManagers.length
              )}{" "}
              of {filteredManagers.length}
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

      <HRManagerModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingManager(null);
        }}
        onSave={handleSave}
        editingManager={editingManager}
        branchOptions={apiBranches}
      />

      {/* VIEW DETAILS MODAL */}

      {viewManager && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  HR Manager Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Employee information
                </p>
              </div>

              <button
                onClick={() => setViewManager(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Employee", viewManager.employee],
                ["Department", viewManager.department],
                ["Branch", viewManager.branch],
                ["Designation", viewManager.designation],
                ["Attendance", viewManager.attendance],
                ["Status", viewManager.status],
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
                onClick={() => setViewManager(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewManager)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit HR Manager
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HR;


import { useMemo, useState, useEffect } from "react";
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

const departments = [
  "Operations",
  "Human Resources",
  "Sales",
  "Training",
  "Finance",
  "Administration",
];

const designations = [
  "Branch Manager",
  "HR Manager",
  "HR Executive",
  "Admissions Counselor",
  "Sales Executive",
  "Trainer",
  "Senior Trainer",
  "Accountant",
  "Admin Executive",
];

const emptyForm = {
  employee: "",
  email: "",
  department: "Operations",
  branch: "Thane",
  designation: "Branch Manager",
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

// ================= EMPLOYEE MODAL =================

function EmployeeModal({ show, onClose, onSave, editingEmployee, branchOptions }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (show) {
      setForm(
        editingEmployee
          ? {
              employee: editingEmployee.employee,
              email: editingEmployee.email || "",
              department: editingEmployee.department,
              branch: editingEmployee.branch,
              designation: editingEmployee.designation,
              attendance: editingEmployee.attendance,
              status: editingEmployee.status,
            }
          : { ...emptyForm }
      );
    }
  }, [show, editingEmployee]);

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
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingEmployee ? "Edit Employee" : "Add Employee"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage employee information and branch assignments.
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
                value={form.employee}
                onChange={handleChange}
                placeholder="Enter employee name"
                className={inputClass}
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
                value={form.email}
                onChange={handleChange}
                placeholder="employee@nettechindia.in"
                className={inputClass}
                required={!editingEmployee}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Department *
              </label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className={inputClass}
              >
                {departments.map((department) => (
                  <option key={department}>{department}</option>
                ))}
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
                className={inputClass}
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
                Designation *
              </label>
              <select
                name="designation"
                value={form.designation}
                onChange={handleChange}
                className={inputClass}
              >
                {designations.map((designation) => (
                  <option key={designation}>{designation}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Attendance
              </label>
              <select
                name="attendance"
                value={form.attendance}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Present</option>
                <option>Absent</option>
                <option>On Leave</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Employment Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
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
              {editingEmployee ? "Save Changes" : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= MAIN COMPONENT =================

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [apiBranches, setApiBranches] = useState([]);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  useEffect(() => {
    let active = true;
    Promise.all([
      listBranchesRequest(),
      listUsersByRoleRequest(["EMPLOYEE", "BRANCH_MANAGER", "HR", "SALES", "TRAINER"]),
    ])
      .then(([branchList, staffUsers]) => {
        if (!active) return;
        if (Array.isArray(branchList)) setApiBranches(branchList);
        setEmployees(
          staffUsers.map((u) => ({
            id: u.id,
            employeeId: `EMP-${u.id}`,
            employee: u.full_name || u.email,
            email: u.email,
            department: "Operations",
            branch: u.roles?.[0]?.branch_name || "All Branches",
            designation: u.roles?.[0]?.role_name || "Employee / Staff",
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

  const filteredEmployees = useMemo(() => {
    let result = employees.filter((employee) => {
      const query = search.toLowerCase();

      const matchesSearch =
        employee.employeeId.toLowerCase().includes(query) ||
        employee.employee.toLowerCase().includes(query) ||
        employee.department.toLowerCase().includes(query) ||
        employee.branch.toLowerCase().includes(query) ||
        employee.designation.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || employee.status === statusFilter;

      const matchesBranch =
        branchFilter === "All" || employee.branch === branchFilter;

      return matchesSearch && matchesStatus && matchesBranch;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [employees, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const paginatedEmployees = filteredEmployees.slice(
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
    setEditingEmployee(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
    setActiveMenu(null);
    setViewEmployee(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
  };

  const resolveRoleCode = (designation = "") => {
    const d = designation.toLowerCase();
    if (d.includes("manager")) return "BRANCH_MANAGER";
    if (d.includes("hr")) return "HR";
    if (d.includes("sales") || d.includes("counsellor")) return "SALES";
    if (d.includes("trainer")) return "TRAINER";
    return "EMPLOYEE";
  };

  const handleSave = async (form) => {
    setFeedback({ type: "", message: "" });

    if (editingEmployee) {
      setEmployees((prev) =>
        prev.map((employee) =>
          employee.id === editingEmployee.id
            ? { ...employee, ...form }
            : employee
        )
      );
      closeModal();
      return;
    }

    try {
      const res = await provisionRoleForBranch({
        branches: apiBranches,
        branchName: form.branch,
        email: form.email,
        fullName: form.employee,
        roleCode: resolveRoleCode(form.designation),
      });
      setFeedback({ type: res.ok ? "success" : "error", message: res.message });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Employee added to list, but failed to send welcome email.",
      });
    }

    const nextNumber =
      Math.max(
        99,
        ...employees.map((employee) =>
          Number(employee.employeeId.replace("EMP-", ""))
        )
      ) + 1;

    setEmployees((prev) => [
      {
        ...form,
        id: Date.now(),
        employeeId: `EMP-${nextNumber}`,
      },
      ...prev,
    ]);

    setCurrentPage(1);
    closeModal();
  };

  // DELETE

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    setEmployees((prev) =>
      prev.filter((employee) => employee.id !== id)
    );

    setActiveMenu(null);
    setViewEmployee(null);
  };

  // CSV EXPORT

  const handleExport = () => {
    const headers = [
      "Employee ID",
      "Employee",
      "Department",
      "Branch",
      "Designation",
      "Attendance",
      "Status",
    ];

    const rows = filteredEmployees.map((employee) => [
      employee.employeeId,
      employee.employee,
      employee.department,
      employee.branch,
      employee.designation,
      employee.attendance,
      employee.status,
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
    link.download = "nettech-employee-management.csv";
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
            Employee Management
          </span>
        </div>

        {/* PAGE HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Employee Management
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage employee records, branch assignments and employment status.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Employee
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
                  placeholder="Search employee management..."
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

          {/* EMPLOYEE TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Employee ID
                  </th>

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
                {paginatedEmployees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {employee.employeeId}
                    </td>

                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {employee.employee}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {employee.department}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {employee.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {employee.designation}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {employee.attendance}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={employee.status} />
                    </td>

                    {/* ACTIONS */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === employee.id ? null : employee.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === employee.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewEmployee(employee);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(employee)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Employee
                          </button>

                          <button
                            onClick={() => handleDelete(employee.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Employee
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedEmployees.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No employees found.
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
              {filteredEmployees.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredEmployees.length
              )}{" "}
              of {filteredEmployees.length}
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

      <EmployeeModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSave}
        editingEmployee={editingEmployee}
        branchOptions={apiBranches}
      />

      {/* VIEW DETAILS MODAL */}

      {viewEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Employee Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Employee information
                </p>
              </div>

              <button
                onClick={() => setViewEmployee(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Employee ID", viewEmployee.employeeId],
                ["Employee", viewEmployee.employee],
                ["Department", viewEmployee.department],
                ["Branch", viewEmployee.branch],
                ["Designation", viewEmployee.designation],
                ["Attendance", viewEmployee.attendance],
                ["Status", viewEmployee.status],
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
                onClick={() => setViewEmployee(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewEmployee)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;

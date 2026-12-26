import { useEffect, useMemo, useState } from "react";
import branchService from "../../../Services/branchService";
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
  EyeOff,
} from "lucide-react";

// ================= EMPTY FORM =================

const emptyForm = {
  name: "",
  manager: "",
  email: "",
  password: "",
  confirmPassword: "",
  status: "Active",
};

// ================= CURRENCY FORMAT =================

const formatCurrency = (amount) => {
  const numericAmount = Number(amount ?? 0);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(numericAmount) ? numericAmount : 0);
};

// ================= AUTO GENERATE BRANCH CODE =================

const generateBranchCode = (branchName, branches) => {
  const prefix =
    branchName
      .trim()
      .replace(/[^a-zA-Z]/g, "")
      .substring(0, 3)
      .toUpperCase() || "BRN";

  const existingCodes = branches.map((branch) => branch.code);

  let number = branches.length + 1;
  let code = `${prefix}-${String(number).padStart(3, "0")}`;

  while (existingCodes.includes(code)) {
    number++;
    code = `${prefix}-${String(number).padStart(3, "0")}`;
  }

  return code;
};

// ================= MAIN COMPONENT =================

function BranchManagement() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [viewBranch, setViewBranch] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const itemsPerPage = 6;

  // Convert Django API fields/status values to the UI shape.
  const mapBranchFromApi = (item) => ({
    id: item.id,
    name: item.name || "",
    code: item.code || "",
    manager: item.manager?.name || "Unassigned",
    email: item.manager?.email || "",
    students: Number(item.students_count ?? 0),
    employees: item.employees_count ?? item.employees ?? 0,
    revenue: item.monthly_revenue ?? item.revenue ?? 0,
    status: item.status === "INACTIVE" ? "Inactive" : "Active",
    address: item.address || "",
    phone: item.phone || "",
  });

  const loadBranches = async () => {
  setLoading(true);
  setPageError("");

  try {
    const response = await branchService.getBranches();

    const results = Array.isArray(response)
      ? response
      : response?.results;

    if (!Array.isArray(results)) {
      throw new Error(
        "Branch API returned an unexpected response format."
      );
    }

    setBranches(results.map(mapBranchFromApi));
  } catch (error) {
    setPageError(
      error.message || "Unable to load branches."
    );
  } finally {
    setLoading(false);
  }
};

//   useEffect(() => {

//   let isMounted = true;

//   const fetchBranches = async () => {
//     setLoading(true);

//     try {
//       const response = await branchService.getBranches();

//       if (isMounted) {
//         const branches = Array.isArray(response)
//           ? response
//           : response.results || response.branches || [];

//         setBranches(branches);
//         setPageError("");
//       }
//     } catch (error) {
//       if (isMounted) {
//         setPageError(
//           error.message || "Unable to load branches from backend."
//         );
//       }
//     } finally {
//       if (isMounted) {
//         setLoading(false);
//       }
//     }
//   };

//   fetchBranches();

//   return () => {
//     isMounted = false;
//   };
// }, []);


useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  loadBranches();
}, []);


  // ================= SEARCH AND FILTER =================

  const filteredBranches = useMemo(() => {
    return branches.filter((branch) => {
      const query = search.toLowerCase();

      const matchesSearch =
        branch.name.toLowerCase().includes(query) ||
        branch.code.toLowerCase().includes(query) ||
        branch.manager.toLowerCase().includes(query) ||
        branch.email.toLowerCase().includes(query);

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

  // ================= OPEN ADD MODAL =================

  const openAddModal = () => {
    setEditingBranch(null);
    setForm({ ...emptyForm });
    setFormError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowModal(true);
    setActiveMenu(null);
  };

  // ================= OPEN EDIT MODAL =================

  const openEditModal = (branch) => {
    setEditingBranch(branch);

    setForm({
      name: branch.name,
      manager: branch.manager,
      email: branch.email,
      password: "",
      confirmPassword: "",
      status: branch.status,
    });

    setFormError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowModal(true);
    setActiveMenu(null);
  };

  // ================= CLOSE MODAL =================

  const closeModal = () => {
    setShowModal(false);
    setEditingBranch(null);
    setForm({ ...emptyForm });
    setFormError("");
  };

  // ================= INPUT CHANGE =================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= CREATE / UPDATE BRANCH =================

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setPageError("");

    const normalizedEmail = form.email.trim().toLowerCase();
    if (!form.name.trim() || !form.manager.trim() || !normalizedEmail) {
      setFormError("Branch name, manager name and email are required.");
      return;
    }

    // Password is required when creating a branch manager account,
    // but optional when editing an existing branch.
    if (!editingBranch && !form.password) {
      setFormError("Password is required when creating a branch.");
      return;
    }

    if (form.password || form.confirmPassword) {
      if (form.password.length < 8) {
        setFormError("Password must contain at least 8 characters.");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setFormError("Password and Confirm Password do not match.");
        return;
      }
    }

    const payload = {
      name: form.name.trim(),
      code: editingBranch?.code || generateBranchCode(form.name, branches),
      status: form.status === "Inactive" ? "INACTIVE" : "ACTIVE",
      manager_name: form.manager.trim(),
      manager_email: normalizedEmail,
    };

    // Backend serializer currently requires manager credentials on branch create.
    if (!editingBranch) payload.manager_password = form.password;

    setSaving(true);
    try {
      if (editingBranch) {
        const updatePayload = {
          name: payload.name,
          status: payload.status,
          manager_name: payload.manager_name,
          manager_email: payload.manager_email,
        };

        // Only send a password when the user entered a new one.
        if (form.password) {
          updatePayload.manager_password = form.password;
        }

        await branchService.updateBranch(editingBranch.id, updatePayload);
      } else {
        await branchService.createBranch(payload);
      }
      await loadBranches();
      setCurrentPage(1);
      closeModal();
    } catch (error) {
      setFormError(error.message || "Could not save branch. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // ================= DELETE BRANCH =================

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this branch?");
    if (!confirmed) return;

    setPageError("");
    try {
      await branchService.deleteBranch(id);
      await loadBranches();
      setActiveMenu(null);
      setViewBranch(null);
    } catch (error) {
      setPageError(error.message || "Could not delete branch.");
    }
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Branch Name",
      "Branch Code",
      "Branch Manager",
      "Branch Email",
      "Total Students",
      "Total Employees",
      "Monthly Revenue",
      "Status",
    ];

    const rows = filteredBranches.map((branch) => [
      branch.name,
      branch.code,
      branch.manager,
      branch.email,
      branch.students,
      branch.employees,
      branch.revenue,
      branch.status,
    ]);

    const csv = [headers, ...rows]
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

  // ================= INPUT STYLES =================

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

        {pageError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {pageError}
            <button onClick={loadBranches} className="ml-3 font-semibold underline">Retry</button>
          </div>
        )}

        {/* TABLE CONTAINER */}

        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          {/* SEARCH / FILTER / EXPORT */}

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

          {/* BRANCH TABLE */}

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
                {loading && (
                  <tr><td colSpan="8" className="px-4 py-12 text-center text-sm text-slate-500">Loading branches from backend...</td></tr>
                )}
                {!loading && paginatedBranches.map((branch) => (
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
                      {typeof branch.manager === "object"
  ? branch.manager?.name || branch.manager?.email || "Unassigned"
  : branch.manager || "Unassigned"}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600 sm:px-4">
                      {(Number(branch.students) || 0).toLocaleString("en-IN")}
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

                {!loading && paginatedBranches.length === 0 && (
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
          Nettech India Institute · Branch records loaded from backend
        </p>
      </div>

      {/* ================= ADD / EDIT BRANCH MODAL ================= */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-xl">

            {/* MODAL HEADER */}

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

            {/* MODAL FORM */}

            <form
              onSubmit={handleSubmit}
              className="max-h-[80vh] space-y-4 overflow-y-auto p-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* BRANCH NAME */}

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

                {/* BRANCH MANAGER */}

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Manager Name *
                  </label>

                  <input
                    name="manager"
                    value={form.manager}
                    onChange={handleInputChange}
                    placeholder="Enter branch manager name"
                    className={inputClass + " mt-1.5"}
                    required
                  />
                </div>

                {/* BRANCH EMAIL */}

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Email *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="branch@nettech.com"
                    className={inputClass + " mt-1.5"}
                    autoComplete="email"
                    required
                  />
                </div>

                {/* PASSWORD */}

                <>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Password *
                      </label>

                      <div className="relative mt-1.5">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={form.password}
                          onChange={handleInputChange}
                          placeholder="Create password"
                          className={inputClass + " pr-10"}
                          minLength={8}
                          autoComplete="new-password"
                          required
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword((prev) => !prev)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                        >
                          {showPassword ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>

                      <p className="mt-1 text-[10px] text-slate-500">
                        Minimum 8 characters.
                      </p>
                    </div>

                    {/* CONFIRM PASSWORD */}

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Confirm Password *
                      </label>

                      <div className="relative mt-1.5">
                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          name="confirmPassword"
                          value={form.confirmPassword}
                          onChange={handleInputChange}
                          placeholder="Confirm password"
                          className={inputClass + " pr-10"}
                          minLength={8}
                          autoComplete="new-password"
                          required
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                        >
                          {showConfirmPassword ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                    </div>
                </>

                {/* BRANCH CODE AUTO GENERATED */}

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Branch Code
                  </label>

                  <input
                    type="text"
                    value={
                      editingBranch
                        ? editingBranch.code
                        : form.name.trim()
                        ? generateBranchCode(form.name, branches)
                        : "Generated automatically"
                    }
                    readOnly
                    className={
                      inputClass +
                      " mt-1.5 cursor-not-allowed bg-slate-50 font-semibold text-[#217C91]"
                    }
                  />

                  <p className="mt-1 text-[10px] text-slate-500">
                    Branch code is generated automatically from the branch name.
                  </p>
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {formError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                  {formError}
                </div>
              )}

              {/* MODAL FOOTER */}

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
                  disabled={saving}
                  className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
                >
                  {saving ? "Saving..." : editingBranch ? "Save Changes" : "Create Branch"}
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

            {/* VIEW HEADER */}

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

            {/* VIEW DETAILS */}

            <div className="space-y-4 p-5">
              {[
                ["Branch Name", viewBranch.name],
                ["Branch Code", viewBranch.code],
                ["Branch Manager", viewBranch.manager],
                ["Branch Email", viewBranch.email],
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

            {/* VIEW FOOTER */}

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
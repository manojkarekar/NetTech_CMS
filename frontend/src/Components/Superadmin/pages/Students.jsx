import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  X,
  Users,
  GraduationCap,
  UserCheck,
  UserX,
  ChevronDown,
  Loader2,
  RefreshCw,
  Building2,
} from "lucide-react";

import studentService from "../../../Services/studentService";
import branchService from "../../../Services/branchService";

const emptyForm = {
  password: "",
  confirmPassword: "",
  name: "",
  student_class: "",
  email: "",
  phone: "",
  branch: "",
  status: "ACTIVE",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

const labelClass =
  "mb-2 block text-sm font-medium text-slate-700";

const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50";

const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50";

function getErrorMessage(error) {
  const data = error?.response?.data || error?.data;

  if (typeof data === "string") {
    return data;
  }

  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([field, messages]) => {
        const message = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);

        return `${field}: ${message}`;
      })
      .join("\n");
  }

  return error?.message || "Something went wrong.";
}

function getStudentList(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.results)) return response.results;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.results))
    return response.data.results;

  return [];
}

function getBranchList(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.results)) return response.results;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.results))
    return response.data.results;

  return [];
}

function getStudentBranchId(student) {
  return String(
    student.branch?.id ??
      student.branch_id ??
      student.branch ??
      ""
  );
}

function StatusBadge({ status }) {
  const active = status === "ACTIVE";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />

      {active ? "Active" : "Inactive"}
    </span>
  );
}

// ================= STUDENT MODAL =================

function StudentModal({
  open,
  editingStudent,
  form,
  setForm,
  saving,
  branches,
  branchesLoading,
  onClose,
  onSubmit,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  if (!open) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {editingStudent
                ? "Edit Student"
                : "Create Student"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {editingStudent
                ? "Update student profile information."
                : "Create a student profile and login account."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="space-y-6 p-6">

            {/* LOGIN CREDENTIALS */}

            {!editingStudent && (
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-900">
                  Student Login Credentials
                </h3>

                <div>
                  <label className={labelClass}>
                    Email Address *
                  </label>

                  <input
                    className={inputClass}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">

                  {/* PASSWORD */}

                  <div>
                    <label className={labelClass}>
                      Password *
                    </label>

                    <div className="relative">
                      <input
                        className={`${inputClass} pr-12`}
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Minimum 8 characters"
                        autoComplete="new-password"
                        minLength={8}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((value) => !value)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-600"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}

                  <div>
                    <label className={labelClass}>
                      Confirm Password *
                    </label>

                    <div className="relative">
                      <input
                        className={`${inputClass} pr-12`}
                        name="confirmPassword"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(
                            (value) => !value
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-indigo-600"
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    {form.confirmPassword &&
                      form.password !== form.confirmPassword && (
                        <p className="mt-2 text-sm text-red-600">
                          Passwords do not match.
                        </p>
                      )}

                    {form.confirmPassword &&
                      form.password === form.confirmPassword && (
                        <p className="mt-2 text-sm text-emerald-600">
                          Passwords match.
                        </p>
                      )}
                  </div>
                </div>

                <p className="text-xs text-slate-500">
                  The student can use their email and password
                  to log in.
                </p>
              </div>
            )}

            {/* PERSONAL INFORMATION */}

            <div>
              <h3 className="mb-4 font-semibold text-slate-900">
                Personal Information
              </h3>

              <div className="grid gap-4 md:grid-cols-2">

                {/* NAME */}

                <div>
                  <label className={labelClass}>
                    Full Name *
                  </label>

                  <input
                    className={inputClass}
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>

                {/* EMAIL WHEN EDITING */}

                {editingStudent && (
                  <div>
                    <label className={labelClass}>
                      Email Address *
                    </label>

                    <input
                      className={inputClass}
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="student@example.com"
                      required
                    />
                  </div>
                )}

                {/* PHONE */}

                <div>
                  <label className={labelClass}>
                    Phone Number *
                  </label>

                  <input
                    className={inputClass}
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    maxLength={15}
                    required
                  />
                </div>

                {/* COURSE */}

                <div>
                  <label className={labelClass}>
                    Class / Course *
                  </label>

                  <input
                    className={inputClass}
                    name="student_class"
                    value={form.student_class}
                    onChange={handleChange}
                    placeholder="e.g. Full Stack Development"
                    required
                  />
                </div>

                {/* BRANCH DROPDOWN */}
<div>
  <label className={labelClass}>
    Branch *
  </label>

  <div className="relative">
    <select
      className={`${inputClass} appearance-none pr-10`}
      name="branch"
      value={form.branch}
      onChange={handleChange}
      required
      disabled={branchesLoading}
    >
      <option value="">
        {branchesLoading
          ? "Loading branches..."
          : "Select Branch"}
      </option>

      {branches.map((branch) => (
        <option
          key={branch.id}
          value={String(branch.id)}
        >
          {branch.name}
        </option>
      ))}
    </select>

    <ChevronDown
      size={16}
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
    />
  </div>

  {!branchesLoading && branches.length === 0 && (
    <p className="mt-2 text-xs text-red-600">
      No branches available. Create a branch first.
    </p>
  )}
</div>

                {/* STATUS */}

                <div>
                  <label className={labelClass}>
                    Account Status
                  </label>

                  <select
                    className={inputClass}
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              className={buttonSecondary}
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={buttonPrimary}
              disabled={saving || branches.length === 0}
            >
              {saving ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Saving...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  {editingStudent
                    ? "Update Student"
                    : "Create Student"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= STUDENT DETAILS MODAL =================

function StudentDetailsModal({ student, branches, onClose }) {
  if (!student) return null;

  const branchName =
    student.branch?.name ||
    branches.find(
      (branch) =>
        String(branch.id) === getStudentBranchId(student)
    )?.name ||
    "—";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Student Details
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-xl font-bold text-indigo-700">
            {student.name?.charAt(0)?.toUpperCase() || "S"}
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {student.name}
            </h3>

            <p className="text-sm text-slate-500">
              {student.student_class}
            </p>

            <div className="mt-2">
              <StatusBadge status={student.status} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <DetailRow label="Email" value={student.email} />
          <DetailRow label="Phone" value={student.phone} />
          <DetailRow
            label="Class / Course"
            value={student.student_class}
          />
          <DetailRow label="Branch" value={branchName} />
          <DetailRow
            label="Section"
            value={student.section || "—"}
          />
          <DetailRow
            label="Percentage"
            value={`${student.percentage ?? 0}%`}
          />
          <DetailRow
            label="Created"
            value={
              student.created_at
                ? new Date(
                    student.created_at
                  ).toLocaleDateString()
                : "—"
            }
          />
        </div>

        <button
          type="button"
          className={`${buttonPrimary} mt-6 w-full`}
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
      <span className="text-sm text-slate-500">
        {label}
      </span>

      <span className="max-w-[65%] break-words text-right text-sm font-medium text-slate-900">
        {value}
      </span>
    </div>
  );
}

// ================= MAIN STUDENTS COMPONENT =================

const Students = () => {
  const [students, setStudents] = useState([]);
  const [branches, setBranches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [branchesLoading, setBranchesLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [branchFilter, setBranchFilter] = useState("ALL");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewStudent, setViewStudent] = useState(null);

  const [form, setForm] = useState(emptyForm);

  // ================= LOAD STUDENTS =================

  const loadStudents = async () => {
    setError("");

    try {
      const response = await studentService.getStudents();

      setStudents(getStudentList(response));
    } catch (err) {
      console.error("Failed to load students:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // ================= LOAD BRANCHES =================

  const loadBranches = async () => {
    setBranchesLoading(true);

    try {
      const response = await branchService.getBranches();

      setBranches(getBranchList(response));
    } catch (err) {
      console.error("Failed to load branches:", err);
      setError(getErrorMessage(err));
    } finally {
      setBranchesLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        const [studentResponse, branchResponse] =
          await Promise.all([
            studentService.getStudents(),
            branchService.getBranches(),
          ]);

        if (!ignore) {
          setStudents(getStudentList(studentResponse));
          setBranches(getBranchList(branchResponse));
        }
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
          setBranchesLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, []);

  // ================= FILTER STUDENTS =================

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        student.name?.toLowerCase().includes(searchValue) ||
        student.email?.toLowerCase().includes(searchValue) ||
        student.phone?.toLowerCase().includes(searchValue) ||
        student.student_class?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "ALL" ||
        student.status === statusFilter;

      const matchesBranch =
        branchFilter === "ALL" ||
        getStudentBranchId(student) === String(branchFilter);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesBranch
      );
    });
  }, [students, search, statusFilter, branchFilter]);

  // ================= STATISTICS =================

  const activeStudents = students.filter(
    (student) => student.status === "ACTIVE"
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "INACTIVE"
  ).length;

  // ================= CREATE MODAL =================

  const openCreateModal = () => {
    setEditingStudent(null);
    setForm({ ...emptyForm });
    setModalOpen(true);
  };

  // ================= EDIT MODAL =================

  const openEditModal = (student) => {
    setEditingStudent(student);

    setForm({
      ...emptyForm,
      name: student.name || "",
      student_class: student.student_class || "",
      email: student.email || "",
      phone: student.phone || "",
      branch: getStudentBranchId(student),
      status: student.status || "ACTIVE",
      password: "",
    });

    setModalOpen(true);
  };

  // ================= CLOSE MODAL =================

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    setForm({ ...emptyForm });
  };

  // ================= SAVE STUDENT =================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.branch) {
      alert("Please select a branch.");
      return;
    }

    if (!editingStudent) {
      if (form.password.length < 8) {
        alert(
          "Password must be at least 8 characters long."
        );
        return;
      }

      if (form.password !== form.confirmPassword) {
        alert(
          "Password and Confirm Password do not match."
        );
        return;
      }
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
  name: form.name.trim(),
  student_class: form.student_class.trim(),
  email: form.email.trim().toLowerCase(),
  phone: form.phone.trim(),
  branch_id: Number(form.branch),
  password: form.password,
  status: form.status,
};

      if (editingStudent) {
        await studentService.updateStudent(
          editingStudent.id,
          payload
        );
      } else {
        payload.password = form.password;

        // confirmPassword is only used for frontend validation.
        // Do not send it to the backend.

        await studentService.createStudent(payload);
      }

      await loadStudents();

      closeModal();
    } catch (err) {
      console.error("Student save failed:", err);

      alert(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // ================= DELETE STUDENT =================

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await studentService.deleteStudent(student.id);

      setStudents((previous) =>
        previous.filter(
          (item) => item.id !== student.id
        )
      );
    } catch (err) {
      console.error("Student delete failed:", err);

      alert(getErrorMessage(err));
    }
  };

  // ================= EXPORT CSV =================

  const exportCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Class",
      "Branch",
      "Status",
    ];

    const rows = filteredStudents.map((student) => {
      const branchName =
        student.branch?.name ||
        branches.find(
          (branch) =>
            String(branch.id) ===
            getStudentBranchId(student)
        )?.name ||
        "";

      return [
        student.name,
        student.email,
        student.phone,
        student.student_class,
        branchName,
        student.status,
      ];
    });

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => {
            const safeValue = String(value ?? "").replace(
              /"/g,
              '""'
            );

            return `"${safeValue}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // ================= UI =================

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Dashboard</span>
              <span>/</span>
              <span className="text-indigo-600">
                Students
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Student Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage student profiles and login accounts.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={buttonSecondary}
              onClick={exportCSV}
            >
              <Download size={18} />
              Export CSV
            </button>

            <button
              type="button"
              className={buttonPrimary}
              onClick={openCreateModal}
            >
              <Plus size={18} />
              Add Student
            </button>
          </div>
        </div>

        {/* ERROR */}

        {error && (
          <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
            <span className="whitespace-pre-wrap">
              {error}
            </span>

            <button
              type="button"
              onClick={() => {
                loadStudents();
                loadBranches();
              }}
              className="inline-flex shrink-0 items-center gap-2 font-semibold"
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {/* STATISTICS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Students"
            value={students.length}
            icon={<Users size={22} />}
            iconClass="bg-indigo-100 text-indigo-600"
          />

          <StatCard
            title="Active Students"
            value={activeStudents}
            icon={<UserCheck size={22} />}
            iconClass="bg-emerald-100 text-emerald-600"
          />

          <StatCard
            title="Inactive Students"
            value={inactiveStudents}
            icon={<UserX size={22} />}
            iconClass="bg-amber-100 text-amber-600"
          />
        </div>

        {/* STUDENTS TABLE */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* SEARCH AND FILTERS */}

          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Students
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredStudents.length} student records found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 sm:w-64"
                  placeholder="Search students..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>

              {/* STATUS FILTER */}

              <div className="relative">
                <select
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm outline-none focus:border-indigo-500 sm:w-40"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value)
                  }
                >
                  <option value="ALL">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>

              {/* BRANCH FILTER */}

              <div className="relative">
                <select
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm outline-none focus:border-indigo-500 sm:w-48"
                  value={branchFilter}
                  onChange={(event) =>
                    setBranchFilter(event.target.value)
                  }
                  disabled={branchesLoading}
                >
                  <option value="ALL">
                    {branchesLoading
                      ? "Loading branches..."
                      : "All Branches"}
                  </option>

                  {branches.map((branch) => (
                    <option
                      key={branch.id}
                      value={String(branch.id)}
                    >
                      {branch.name}
                    </option>
                  ))}
                </select>

                <Building2
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* LOADING */}

          {loading ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2
                size={32}
                className="animate-spin text-indigo-600"
              />

              <p className="text-sm">
                Loading students...
              </p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-6 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <GraduationCap size={32} />
              </div>

              <h3 className="font-semibold text-slate-900">
                No students found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Add a new student or change your search
                and branch filters.
              </p>

              <button
                type="button"
                className={`${buttonPrimary} mt-5`}
                onClick={openCreateModal}
              >
                <Plus size={18} />
                Add Student
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <TableHeader>Student</TableHeader>
                    <TableHeader>Class / Course</TableHeader>
                    <TableHeader>Branch</TableHeader>
                    <TableHeader>Phone</TableHeader>
                    <TableHeader>Status</TableHeader>
                    <TableHeader>Actions</TableHeader>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student) => {
                    const branchName =
                      student.branch?.name ||
                      branches.find(
                        (branch) =>
                          String(branch.id) ===
                          getStudentBranchId(student)
                      )?.name ||
                      "—";

                    return (
                      <tr
                        key={student.id}
                        className="transition hover:bg-slate-50"
                      >
                        {/* STUDENT */}

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700">
                              {student.name
                                ?.charAt(0)
                                ?.toUpperCase() || "S"}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-900">
                                {student.name}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {student.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* COURSE */}

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-slate-800">
                            {student.student_class}
                          </p>
                        </td>

                        {/* BRANCH */}

                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700">
                            <Building2 size={14} />
                            {branchName}
                          </span>
                        </td>

                        {/* PHONE */}

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {student.phone}
                        </td>

                        {/* STATUS */}

                        <td className="px-5 py-4">
                          <StatusBadge
                            status={student.status}
                          />
                        </td>

                        {/* ACTIONS */}

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1">
                            <ActionButton
                              title="View"
                              onClick={() =>
                                setViewStudent(student)
                              }
                            >
                              <Eye size={17} />
                            </ActionButton>

                            <ActionButton
                              title="Edit"
                              onClick={() =>
                                openEditModal(student)
                              }
                            >
                              <Pencil size={17} />
                            </ActionButton>

                            <ActionButton
                              title="Delete"
                              danger
                              onClick={() =>
                                handleDelete(student)
                              }
                            >
                              <Trash2 size={17} />
                            </ActionButton>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* TABLE FOOTER */}

          {!loading && filteredStudents.length > 0 && (
            <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
              Showing {filteredStudents.length} of{" "}
              {students.length} students
            </div>
          )}
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}

      <StudentModal
        open={modalOpen}
        editingStudent={editingStudent}
        form={form}
        setForm={setForm}
        saving={saving}
        branches={branches}
        branchesLoading={branchesLoading}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      {/* STUDENT DETAILS MODAL */}

      <StudentDetailsModal
        student={viewStudent}
        branches={branches}
        onClose={() => setViewStudent(null)}
      />
    </div>
  );
};

// ================= STAT CARD =================

function StatCard({
  title,
  value,
  icon,
  iconClass,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold text-slate-900">
            {value}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

// ================= TABLE HEADER =================

function TableHeader({ children }) {
  return (
    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
      {children}
    </th>
  );
}

// ================= ACTION BUTTON =================

function ActionButton({
  children,
  title,
  danger,
  onClick,
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`rounded-lg p-2 transition ${
        danger
          ? "text-red-500 hover:bg-red-50"
          : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
      }`}
    >
      {children}
    </button>
  );
}

export default Students;
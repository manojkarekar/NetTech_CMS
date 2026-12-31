/* eslint-disable react-hooks/set-state-in-effect */

import { useMemo, useState, useEffect, useCallback } from "react";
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
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  listBranchesRequest,
  provisionRoleForBranch,
} from "../../../features/auth/api/authApi";
import {
  getTrainers,
  createTrainer,
  patchTrainer,
  deleteTrainer,
} from "../../../Services/trainerService";

const SPECIALIZATION_OPTIONS = [
  "MERN Stack",
  "Django",
  "Python",
  "Cyber Security",
  "AI / ML",
  "CAD",
  "Java",
  "MySQL",
  "Data Analytics",
  "Full Stack Development",
  "Cloud Computing",
  "Data Science",
  "Digital Marketing",
  "Graphic Design",
];

const emptyForm = {
  trainerCode: "",
  name: "",
  branch: "",
  branchId: "",
  specialization: "",
  teachingSkills: [],
  email: "",
  password: "",
  confirmPassword: "",
  status: "Active",
};

function normalizeStatusLabel(status) {
  return String(status).toUpperCase() === "INACTIVE" ? "Inactive" : "Active";
}

function normalizeTrainer(item, branches = []) {
  const branchObj =
    branches.find(
      (b) => String(b.id) === String(item.branch_id ?? item.branch)
    ) || branches.find((b) => b.name === item.branch_name);

  return {
    id: item.id,
    trainerCode: item.trainer_code || item.trainerCode || "",
    name: item.name || item.full_name || item.email,
    branch: item.branch_name || branchObj?.name || "Unassigned",
    branchId: item.branch_id ?? branchObj?.id ?? "",
    specialization: item.specialization || "—",
    teachingSkills: Array.isArray(item.teaching_skills)
      ? item.teaching_skills
      : Array.isArray(item.teachingSkills)
      ? item.teachingSkills
      : [],
    email: item.email,
    status: normalizeStatusLabel(item.status),
  };
}

function TrainerModal({
  show,
  onClose,
  onSave,
  editingTrainer,
  branchOptions,
  saving,
}) {
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!show) return;

    const defaultBranch = branchOptions[0];
    setForm(
      editingTrainer
        ? {
            ...emptyForm,
            ...editingTrainer,
            branchId: editingTrainer.branchId || defaultBranch?.id || "",
            branch: editingTrainer.branch || defaultBranch?.name || "",
            teachingSkills: editingTrainer.teachingSkills || [],
            password: "",
            confirmPassword: "",
          }
        : {
            ...emptyForm,
            branch: defaultBranch?.name || "",
            branchId: defaultBranch?.id || "",
          }
    );
    setFormError("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [editingTrainer, show, branchOptions]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "branchId") {
      const selectedBranch = branchOptions.find(
        (b) => String(b.id) === String(value)
      );
      setForm((prev) => ({
        ...prev,
        branchId: value,
        branch: selectedBranch?.name || prev.branch,
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSkillChange = (skill, checked) => {
    setForm((prev) => ({
      ...prev,
      teachingSkills: checked
        ? [...new Set([...(prev.teachingSkills || []), skill])]
        : (prev.teachingSkills || []).filter((item) => item !== skill),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!form.branchId) {
      setFormError("Please select a branch.");
      return;
    }

    if (!editingTrainer && !form.password) {
      setFormError("Please enter a password for the trainer account.");
      return;
    }

    if (form.password && form.password.length < 8) {
      setFormError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setFormError("Password and Confirm Password do not match.");
      return;
    }

    if (!form.specialization) {
      setFormError("Please select the trainer's primary specialization.");
      return;
    }

    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="my-auto max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingTrainer ? "Edit Trainer" : "Add New Trainer"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {editingTrainer?.trainerCode
                ? `Trainer ID: ${editingTrainer.trainerCode}`
                : "Trainer ID is generated automatically upon creation."}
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {editingTrainer && (
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Trainer ID
                </label>
                <input
                  value={form.trainerCode || "—"}
                  readOnly
                  disabled
                  className={`${inputClass} bg-slate-50 font-mono text-slate-500`}
                />
              </div>
            )}

            <div className={editingTrainer ? "" : "sm:col-span-2"}>
              <label className="text-xs font-semibold text-slate-700">
                Trainer Name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter trainer name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Branch *
              </label>
              <select
                name="branchId"
                value={form.branchId}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Branch</option>
                {branchOptions.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Primary Specialization *
              </label>
              <select
                name="specialization"
                value={form.specialization}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Primary Specialization</option>
                {SPECIALIZATION_OPTIONS.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">
                Other Technologies This Trainer Can Teach
              </label>
              <p className="mt-1 text-[11px] text-slate-500">
                Select all additional skills the trainer is qualified to teach.
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-2">
                {SPECIALIZATION_OPTIONS.filter(
                  (skill) => skill !== form.specialization
                ).map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <input
                      type="checkbox"
                      checked={(form.teachingSkills || []).includes(skill)}
                      onChange={(e) =>
                        handleSkillChange(skill, e.target.checked)
                      }
                      className="accent-[#217C91]"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="trainer@nettechindia.com"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                {editingTrainer ? "New Password (optional)" : "Password *"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={
                    editingTrainer
                      ? "Leave blank to keep current password"
                      : "Create password (min. 8 characters)"
                  }
                  className={`${inputClass} pr-16`}
                  required={!editingTrainer}
                  autoComplete="new-password"
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#217C91]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                {editingTrainer ? "Confirm New Password" : "Confirm Password *"}
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className={`${inputClass} pr-16`}
                  required={!editingTrainer || Boolean(form.password)}
                  autoComplete="new-password"
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-[#217C91]"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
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
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {formError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {formError}
            </div>
          )}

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
              disabled={saving}
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A] disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingTrainer
                ? "Save Changes"
                : "Add Trainer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const normalized = normalizeStatusLabel(status);
  const styles = {
    Active: "bg-[#E7F5EF] text-[#176A50]",
    Inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[normalized]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {normalized}
    </span>
  );
}

function Trainers() {
  const [trainers, setTrainers] = useState([]);
  const [apiBranches, setApiBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [viewTrainer, setViewTrainer] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [branchList, trainerResponse] = await Promise.all([
        listBranchesRequest().catch(() => []),
        getTrainers(),
      ]);

      const branches = Array.isArray(branchList) ? branchList : [];
      const rawTrainers = Array.isArray(trainerResponse)
        ? trainerResponse
        : trainerResponse?.results || [];

      setApiBranches(branches);
      setTrainers(rawTrainers.map((t) => normalizeTrainer(t, branches)));
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to load trainers.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredTrainers = useMemo(() => {
    return trainers.filter((trainer) => {
      const query = search.toLowerCase();

      const matchesSearch =
        (trainer.trainerCode || "").toLowerCase().includes(query) ||
        trainer.name.toLowerCase().includes(query) ||
        trainer.branch.toLowerCase().includes(query) ||
        trainer.specialization.toLowerCase().includes(query) ||
        trainer.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || trainer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [trainers, search, statusFilter]);

  const totalPages = Math.ceil(filteredTrainers.length / itemsPerPage);

  const paginatedTrainers = filteredTrainers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openAddModal = () => {
    setEditingTrainer(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (trainer) => {
    setEditingTrainer(trainer);
    setShowModal(true);
    setActiveMenu(null);
    setViewTrainer(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTrainer(null);
  };

  const handleSaveTrainer = async (form) => {
    setSaving(true);
    setFeedback({ type: "", message: "" });

    const branchId = Number(form.branchId);
    if (!branchId) {
      setFeedback({ type: "error", message: "Please select a valid branch." });
      setSaving(false);
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      branch_id: branchId,
      specialization: form.specialization,
      teaching_skills: form.teachingSkills || [],
      status: form.status.toUpperCase(),
    };

    try {
      if (editingTrainer) {
        const updated = await patchTrainer(editingTrainer.id, payload);
        const normalized = normalizeTrainer(updated, apiBranches);
        setTrainers((prev) =>
          prev.map((trainer) =>
            trainer.id === editingTrainer.id ? normalized : trainer
          )
        );
        setFeedback({
          type: "success",
          message: `Trainer ${normalized.trainerCode || ""} updated.`,
        });
      } else {
        const created = await createTrainer(payload);
        const normalized = normalizeTrainer(created, apiBranches);
        setTrainers((prev) => [normalized, ...prev]);

        try {
          const roleRes = await provisionRoleForBranch({
            branches: apiBranches,
            branchName: form.branch,
            email: form.email.trim(),
            fullName: form.name.trim(),
            password: form.password,
            roleCode: "TRAINER",
          });
          setFeedback({
            type: roleRes.ok ? "success" : "error",
            message: roleRes.ok
              ? `Trainer created (${normalized.trainerCode || "ID pending"}).`
              : roleRes.message ||
                `Trainer created (${normalized.trainerCode || ""}), but role provisioning returned a warning.`,
          });
        } catch (roleErr) {
          setFeedback({
            type: "error",
            message:
              roleErr.message ||
              `Trainer saved (${normalized.trainerCode || ""}), but account provisioning failed.`,
          });
        }
        setCurrentPage(1);
      }

      closeModal();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to save trainer.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this trainer?")) {
      return;
    }

    try {
      await deleteTrainer(id);
      setTrainers((prev) => prev.filter((trainer) => trainer.id !== id));
      setActiveMenu(null);
      setViewTrainer(null);
      setFeedback({ type: "success", message: "Trainer deleted." });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Failed to delete trainer.",
      });
    }
  };

  const handleExport = () => {
    const headers = [
      "Trainer ID",
      "Trainer",
      "Branch",
      "Primary Specialization",
      "Additional Teaching Skills",
      "Contact",
      "Status",
    ];

    const rows = filteredTrainers.map((trainer) => [
      trainer.trainerCode || "",
      trainer.name,
      trainer.branch,
      trainer.specialization,
      (trainer.teachingSkills || []).join("; "),
      trainer.email,
      trainer.status,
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
    link.download = "nettech-trainers.csv";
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
          <span className="font-semibold text-slate-800">Trainers</span>
        </div>

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Trainers
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage trainers, branches, and teaching specializations.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Trainer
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
            >
              <X size={14} />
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
                  placeholder="Search by ID, name, branch..."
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
            <table className="w-full min-w-[980px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Trainer ID",
                    "Trainer",
                    "Branch",
                    "Specialization",
                    "Contact",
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
                {paginatedTrainers.map((trainer) => (
                  <tr key={trainer.id} className="transition hover:bg-[#F8FAFA]">
                    <td className="px-3 py-3.5 font-mono text-xs font-semibold text-[#217C91]">
                      {trainer.trainerCode || "—"}
                    </td>
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {trainer.name}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {trainer.branch}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {trainer.specialization}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {trainer.email}
                    </td>
                    <td className="px-3 py-3.5">
                      <StatusBadge status={trainer.status} />
                    </td>
                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === trainer.id ? null : trainer.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === trainer.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setViewTrainer(trainer);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(trainer)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Trainer
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(trainer.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Trainer
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {!loading && paginatedTrainers.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No trainers found. Try changing your search or filter.
                    </td>
                  </tr>
                )}

                {loading && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      Loading trainers...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              {filteredTrainers.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(currentPage * itemsPerPage, filteredTrainers.length)} of{" "}
              {filteredTrainers.length}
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

      <TrainerModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveTrainer}
        editingTrainer={editingTrainer}
        branchOptions={apiBranches}
        saving={saving}
      />

      {viewTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Trainer Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Trainer profile and teaching skills
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewTrainer(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Trainer ID", viewTrainer.trainerCode || "—"],
                ["Trainer", viewTrainer.name],
                ["Branch", viewTrainer.branch],
                ["Primary Specialization", viewTrainer.specialization],
                [
                  "Other Teaching Skills",
                  (viewTrainer.teachingSkills || []).join(", ") || "—",
                ],
                ["Contact", viewTrainer.email],
                ["Status", viewTrainer.status],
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
                onClick={() => setViewTrainer(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => openEditModal(viewTrainer)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Trainer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Trainers;
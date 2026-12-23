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
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  listBranchesRequest,
  listUsersByRoleRequest,
  provisionRoleForBranch,
} from "../../../features/auth/api/authApi";

// ================= SAMPLE TRAINER DATA =================

const initialTrainers = [
  {
    id: 1,
    name: "Kabir Shah",
    branch: "Thane",
    specialization: "Full Stack Development",
    batch: "WD-THN01",
    email: "trainer1@nettechindia.com",
    status: "Active",
  },
  {
    id: 2,
    name: "Diya Kulkarni",
    branch: "Andheri",
    specialization: "Cyber Security",
    batch: "WD-AND01",
    email: "trainer2@nettechindia.com",
    status: "Active",
  },
  {
    id: 3,
    name: "Arjun Rao",
    branch: "Borivali",
    specialization: "Cloud Computing",
    batch: "WD-BOR01",
    email: "trainer3@nettechindia.com",
    status: "Active",
  },
  {
    id: 4,
    name: "Sana Sheikh",
    branch: "Dadar",
    specialization: "Data Science",
    batch: "WD-DDR01",
    email: "trainer4@nettechindia.com",
    status: "Active",
  },
  {
    id: 5,
    name: "Riya More",
    branch: "Navi Mumbai",
    specialization: "Digital Marketing",
    batch: "WD-NVM01",
    email: "trainer5@nettechindia.com",
    status: "Active",
  },
  {
    id: 6,
    name: "Aditya Pawar",
    branch: "Panvel",
    specialization: "Graphic Design",
    batch: "WD-PNV01",
    email: "trainer6@nettechindia.com",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  branch: "Thane",
  specialization: "",
  batch: "",
  email: "",
  status: "Active",
};

// ================= TRAINER MODAL =================

function TrainerModal({ show, onClose, onSave, editingTrainer, branchOptions }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(editingTrainer ? { ...editingTrainer } : emptyForm);
  }, [editingTrainer, show]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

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

        {/* HEADER */}

        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingTrainer ? "Edit Trainer" : "Add New Trainer"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage trainer details and assignments.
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
                {(branchOptions && branchOptions.length > 0
                  ? branchOptions.map((b) => b.name)
                  : [
                      "Thane",
                      "Andheri",
                      "Borivali",
                      "Dadar",
                      "Navi Mumbai",
                      "Panvel",
                    ]
                ).map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Specialization *
              </label>
              <select
                name="specialization"
                value={form.specialization}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Specialization</option>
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
                Assigned Batch *
              </label>
              <input
                name="batch"
                value={form.batch}
                onChange={handleChange}
                placeholder="e.g. WD-THN01"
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
                placeholder="trainer@nettechindia.com"
                className={inputClass}
                required
              />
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

          {/* FOOTER */}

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
              {editingTrainer ? "Save Changes" : "Add Trainer"}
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
    Active: "bg-[#E7F5EF] text-[#176A50]",
    Inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN TRAINERS COMPONENT =================

function Trainers() {
  const [trainers, setTrainers] = useState([]);
  const [apiBranches, setApiBranches] = useState([]);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [viewTrainer, setViewTrainer] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  useEffect(() => {
    let active = true;
    Promise.all([listBranchesRequest(), listUsersByRoleRequest(["TRAINER"])])
      .then(([branchList, trainerUsers]) => {
        if (!active) return;
        if (Array.isArray(branchList)) setApiBranches(branchList);
        setTrainers(
          trainerUsers.map((u) => ({
            id: u.id,
            name: u.full_name || u.email,
            branch: u.roles?.[0]?.branch_name || "Unassigned",
            specialization: "—",
            batch: "—",
            email: u.email,
            status: u.is_active ? "Active" : "Inactive",
          }))
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // SEARCH AND FILTER

  const filteredTrainers = useMemo(() => {
    return trainers.filter((trainer) => {
      const query = search.toLowerCase();

      const matchesSearch =
        trainer.name.toLowerCase().includes(query) ||
        trainer.branch.toLowerCase().includes(query) ||
        trainer.specialization.toLowerCase().includes(query) ||
        trainer.batch.toLowerCase().includes(query) ||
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

  // ADD TRAINER

  const openAddModal = () => {
    setEditingTrainer(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  // EDIT TRAINER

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

  // SAVE TRAINER

  const handleSaveTrainer = async (form) => {
    setFeedback({ type: "", message: "" });

    if (editingTrainer) {
      setTrainers((prev) =>
        prev.map((trainer) =>
          trainer.id === editingTrainer.id
            ? { ...trainer, ...form }
            : trainer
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
        fullName: form.name,
        roleCode: "TRAINER",
      });
      setFeedback({ type: res.ok ? "success" : "error", message: res.message });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Trainer added to list, but failed to send welcome email.",
      });
    }

    setTrainers((prev) => [
      { ...form, id: Date.now() },
      ...prev,
    ]);
    setCurrentPage(1);
    closeModal();
  };

  // DELETE TRAINER

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this trainer?")) {
      return;
    }

    setTrainers((prev) => prev.filter((trainer) => trainer.id !== id));
    setActiveMenu(null);
    setViewTrainer(null);
  };

  // CSV EXPORT

  const handleExport = () => {
    const headers = [
      "Trainer",
      "Branch",
      "Specialization",
      "Assigned Batch",
      "Contact",
      "Status",
    ];

    const rows = filteredTrainers.map((trainer) => [
      trainer.name,
      trainer.branch,
      trainer.specialization,
      trainer.batch,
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

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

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

        {/* BREADCRUMB */}

        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">Trainers</span>
        </div>

        {/* PAGE HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Trainers
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage trainers and their course and batch assignments.
            </p>
          </div>

          <button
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
              {feedback.type === "error" ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>{feedback.message}</span>
            </div>
            <button type="button" onClick={() => setFeedback({ type: "", message: "" })}>
              <X size={14} />
            </button>
          </div>
        )}

        {/* TRAINERS TABLE */}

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
                  placeholder="Search trainers..."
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
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Trainer",
                    "Branch",
                    "Specialization",
                    "Assigned Batch",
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
                  <tr
                    key={trainer.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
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
                      {trainer.batch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {trainer.email}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={trainer.status} />
                    </td>

                    {/* ACTIONS */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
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
                            onClick={() => openEditModal(trainer)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Trainer
                          </button>

                          <button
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

                {paginatedTrainers.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No trainers found. Try changing your search or filter.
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
              {filteredTrainers.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredTrainers.length
              )}{" "}
              of {filteredTrainers.length}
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

      <TrainerModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveTrainer}
        editingTrainer={editingTrainer}
        branchOptions={apiBranches}
      />

      {/* VIEW TRAINER MODAL */}

      {viewTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Trainer Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Trainer and assignment information
                </p>
              </div>

              <button
                onClick={() => setViewTrainer(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Trainer", viewTrainer.name],
                ["Branch", viewTrainer.branch],
                ["Specialization", viewTrainer.specialization],
                ["Assigned Batch", viewTrainer.batch],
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
                onClick={() => setViewTrainer(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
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

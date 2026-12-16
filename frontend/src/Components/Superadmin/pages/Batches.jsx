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

// ================= SAMPLE BATCH DATA =================

const initialBatches = [
  {
    id: 1,
    batch: "WD-THN01",
    course: "Full Stack Development",
    branch: "Thane",
    trainer: "Kabir Shah",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
  {
    id: 2,
    batch: "WD-AND01",
    course: "Full Stack Development",
    branch: "Andheri",
    trainer: "Diya Kulkarni",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
  {
    id: 3,
    batch: "WD-BOR01",
    course: "Full Stack Development",
    branch: "Borivali",
    trainer: "Arjun Rao",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
  {
    id: 4,
    batch: "WD-DDR01",
    course: "Full Stack Development",
    branch: "Dadar",
    trainer: "Sana Sheikh",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
  {
    id: 5,
    batch: "WD-NVM01",
    course: "Full Stack Development",
    branch: "Navi Mumbai",
    trainer: "Riya More",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
  {
    id: 6,
    batch: "WD-PNV01",
    course: "Full Stack Development",
    branch: "Panvel",
    trainer: "Aditya Pawar",
    schedule: "Mon / Wed · 10:00 AM",
    capacity: 30,
    status: "Active",
  },
];

const emptyForm = {
  batch: "",
  course: "",
  branch: "Thane",
  trainer: "",
  schedule: "",
  capacity: "30",
  status: "Active",
};

// ================= BATCH MODAL =================

function BatchModal({ show, onClose, onSave, editingBatch }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      editingBatch
        ? { ...editingBatch, capacity: String(editingBatch.capacity) }
        : emptyForm
    );
  }, [editingBatch, show]);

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
    onSave({
      ...form,
      capacity: Number(form.capacity),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        {/* HEADER */}
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingBatch ? "Edit Batch" : "Add New Batch"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage batch schedules, trainers and capacity.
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
              Batch Code *
            </label>
            <input
              name="batch"
              value={form.batch}
              onChange={handleChange}
              placeholder="e.g. WD-THN02"
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course *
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
                Branch *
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
                Trainer Name *
              </label>
              <input
                name="trainer"
                value={form.trainer}
                onChange={handleChange}
                placeholder="Enter trainer name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Batch Capacity *
              </label>
              <input
                type="number"
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                min="1"
                placeholder="Enter capacity"
                className={inputClass}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700">
                Schedule *
              </label>
              <input
                name="schedule"
                value={form.schedule}
                onChange={handleChange}
                placeholder="e.g. Mon / Wed · 10:00 AM"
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
              {editingBatch ? "Save Changes" : "Add Batch"}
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
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN BATCHES COMPONENT =================

function Batches() {
  const [batches, setBatches] = useState(initialBatches);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [viewBatch, setViewBatch] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  // SEARCH AND FILTER

  const filteredBatches = useMemo(() => {
    return batches.filter((batch) => {
      const query = search.toLowerCase();

      const matchesSearch =
        batch.batch.toLowerCase().includes(query) ||
        batch.course.toLowerCase().includes(query) ||
        batch.branch.toLowerCase().includes(query) ||
        batch.trainer.toLowerCase().includes(query) ||
        batch.schedule.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || batch.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [batches, search, statusFilter]);

  const totalPages = Math.ceil(filteredBatches.length / itemsPerPage);

  const paginatedBatches = filteredBatches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ADD BATCH

  const openAddModal = () => {
    setEditingBatch(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  // EDIT BATCH

  const openEditModal = (batch) => {
    setEditingBatch(batch);
    setShowModal(true);
    setActiveMenu(null);
    setViewBatch(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBatch(null);
  };

  // SAVE BATCH

  const handleSaveBatch = (form) => {
    if (editingBatch) {
      setBatches((prev) =>
        prev.map((batch) =>
          batch.id === editingBatch.id
            ? { ...batch, ...form }
            : batch
        )
      );
    } else {
      setBatches((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // DELETE BATCH

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this batch?")) {
      return;
    }

    setBatches((prev) => prev.filter((batch) => batch.id !== id));
    setActiveMenu(null);
    setViewBatch(null);
  };

  // EXPORT CSV

  const handleExport = () => {
    const headers = [
      "Batch",
      "Course",
      "Branch",
      "Trainer",
      "Schedule",
      "Capacity",
      "Status",
    ];

    const rows = filteredBatches.map((batch) => [
      batch.batch,
      batch.course,
      batch.branch,
      batch.trainer,
      batch.schedule,
      batch.capacity,
      batch.status,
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
    link.download = "nettech-batches.csv";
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
          <span className="font-semibold text-slate-800">Batches</span>
        </div>

        {/* PAGE HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Batches
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage batch schedules, trainer assignments and capacity.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Batch
          </button>
        </div>

        {/* BATCH TABLE */}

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
                  placeholder="Search batches..."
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
                    "Batch",
                    "Course",
                    "Branch",
                    "Trainer",
                    "Schedule",
                    "Capacity",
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
                {paginatedBatches.map((batch) => (
                  <tr
                    key={batch.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {batch.batch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {batch.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {batch.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {batch.trainer}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                      {batch.schedule}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {batch.capacity}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={batch.status} />
                    </td>

                    {/* ACTIONS */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === batch.id ? null : batch.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === batch.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewBatch(batch);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(batch)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Batch
                          </button>

                          <button
                            onClick={() => handleDelete(batch.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Batch
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedBatches.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No batches found. Try changing your search or filter.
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
              {filteredBatches.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredBatches.length
              )}{" "}
              of {filteredBatches.length}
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

      <BatchModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveBatch}
        editingBatch={editingBatch}
      />

      {/* VIEW BATCH MODAL */}

      {viewBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Batch Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Batch information and schedule
                </p>
              </div>

              <button
                onClick={() => setViewBatch(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Batch", viewBatch.batch],
                ["Course", viewBatch.course],
                ["Branch", viewBatch.branch],
                ["Trainer", viewBatch.trainer],
                ["Schedule", viewBatch.schedule],
                ["Capacity", viewBatch.capacity],
                ["Status", viewBatch.status],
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
                onClick={() => setViewBatch(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewBatch)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Batch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Batches;

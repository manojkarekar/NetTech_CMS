import React, { useCallback, useEffect, useState } from "react";
import batchService from "../../../Services/batchService";
import {
  Plus,
  Search,
  Download,
  Pencil,
  Trash2,
  Eye,
  X,
  Clock,
  Users,
  CalendarDays,
  RefreshCw,
} from "lucide-react";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const EMPTY_FORM = {
  name: "",
  course_code: "",
  branch_code: "",
  trainer_id: "",
  class_days: [],
  start_time: "09:00",
  end_time: "11:00",
  capacity: 30,
  status: "ACTIVE",
};

const Batches = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [modalOpen, setModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);
  const [viewingBatch, setViewingBatch] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const fetchBatches = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await batchService.getBatches();

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.data || [];

      setBatches(data);
    } catch (err) {
      setError(err.message || "Failed to load batches.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBatches();
  }, [fetchBatches]);

  const openCreateModal = () => {
    setEditingBatch(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (batch) => {
    setEditingBatch(batch);

    setForm({
      name: batch.name || "",
      course_code:
        batch.course_code ??
        batch.course?.code ??
        (typeof batch.course === "string" ? batch.course : ""),
      branch_code:
        batch.branch_code ??
        batch.branch?.code ??
        (typeof batch.branch === "string" ? batch.branch : ""),
      trainer_id:
        batch.trainer_id ??
        batch.trainer_code ??
        batch.trainer?.id ??
        batch.trainer ??
        "",
      class_days: batch.class_days || [],
      start_time: batch.start_time || "09:00",
      end_time: batch.end_time || "11:00",
      capacity: batch.capacity || 30,
      status: batch.status || "ACTIVE",
    });

    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      class_days: prev.class_days.includes(day)
        ? prev.class_days.filter((item) => item !== day)
        : [...prev.class_days, day],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter batch name.");
      return;
    }

    if (!form.course_code.trim()) {
      alert("Please enter course code.");
      return;
    }

    if (!form.branch_code.trim()) {
      alert("Please enter branch code.");
      return;
    }

    if (!String(form.trainer_id).trim()) {
      alert("Please enter trainer ID.");
      return;
    }

    if (!form.class_days.length) {
      alert("Please select at least one class day.");
      return;
    }

    if (form.start_time >= form.end_time) {
      alert("End time must be after start time.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      course_code: form.course_code.trim().toUpperCase(),
      branch_code: form.branch_code.trim().toUpperCase(),
      trainer_id: String(form.trainer_id).trim().toUpperCase(),
      class_days: form.class_days,
      start_time: form.start_time,
      end_time: form.end_time,
      capacity: Number(form.capacity),
      status: form.status,
    };

    try {
      setSaving(true);

      if (editingBatch) {
        await batchService.updateBatch(editingBatch.id, payload);
      } else {
        await batchService.createBatch(payload);
      }

      setModalOpen(false);
      setForm(EMPTY_FORM);
      setEditingBatch(null);

      await fetchBatches();
    } catch (err) {
      alert(err.message || "Failed to save batch.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (batch) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete batch "${batch.name}"?`
    );

    if (!confirmed) return;

    try {
      await batchService.deleteBatch(batch.id);
      await fetchBatches();
    } catch (err) {
      alert(err.message || "Failed to delete batch.");
    }
  };

  const filteredBatches = batches.filter((batch) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (batch.name || "").toLowerCase().includes(searchText) ||
      (batch.code || "").toLowerCase().includes(searchText) ||
      (batch.course_code || "").toLowerCase().includes(searchText) ||
      (batch.course_name || "").toLowerCase().includes(searchText) ||
      (batch.branch_code || "").toLowerCase().includes(searchText) ||
      (batch.branch_name || "").toLowerCase().includes(searchText) ||
      String(batch.trainer_id || batch.trainer_code || "")
        .toLowerCase()
        .includes(searchText) ||
      (batch.trainer_name || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" || batch.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const exportCSV = () => {
    const headers = [
      "Batch Code",
      "Batch Name",
      "Course Code",
      "Course",
      "Branch Code",
      "Branch",
      "Trainer ID",
      "Trainer",
      "Days",
      "Start Time",
      "End Time",
      "Capacity",
      "Status",
    ];

    const rows = filteredBatches.map((batch) => [
      batch.code || "",
      batch.name || "",
      batch.course_code || "",
      batch.course_name || "",
      batch.branch_code || "",
      batch.branch_name || "",
      batch.trainer_id || batch.trainer_code || "",
      batch.trainer_name || "",
      (batch.class_days || []).join(", "),
      batch.start_time || "",
      batch.end_time || "",
      batch.capacity || "",
      batch.status || "",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "batches.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const getStatusClass = (status) => {
    return status === "ACTIVE"
      ? "bg-green-100 text-green-700"
      : "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Batch Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage courses, trainers, schedules and student batches.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            <Download size={17} />
            Export
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Create Batch
          </button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Batches</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {batches.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Batches</p>
          <h2 className="mt-2 text-2xl font-bold text-green-600">
            {batches.filter((batch) => batch.status === "ACTIVE").length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Batches</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-500">
            {batches.filter((batch) => batch.status !== "ACTIVE").length}
          </h2>
        </div>
      </div>

      {/* FILTERS */}
      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search batch, course code, trainer ID or branch code..."
            className="w-full rounded-lg border bg-white py-2.5 pl-10 pr-4 outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2.5 outline-none focus:border-blue-500"
        >
          <option value="ALL">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>

        <button
          type="button"
          onClick={fetchBatches}
          className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 hover:bg-gray-100"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full min-w-[1000px] text-left">
          <thead className="bg-gray-100 text-sm text-gray-600">
            <tr>
              <th className="px-5 py-4">Batch</th>
              <th className="px-5 py-4">Course</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Trainer</th>
              <th className="px-5 py-4">Schedule</th>
              <th className="px-5 py-4">Capacity</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan="8" className="py-12 text-center text-gray-500">
                  Loading batches...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="8" className="py-12 text-center text-red-600">
                  {error}
                  <button
                    type="button"
                    onClick={fetchBatches}
                    className="ml-3 text-blue-600 underline"
                  >
                    Retry
                  </button>
                </td>
              </tr>
            ) : filteredBatches.length === 0 ? (
              <tr>
                <td colSpan="8" className="py-12 text-center text-gray-500">
                  No batches found.
                </td>
              </tr>
            ) : (
              filteredBatches.map((batch) => (
                <tr key={batch.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">{batch.name}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {batch.code || `BATCH-${batch.id}`}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    <p className="font-medium">
                      {batch.course_code || batch.course}
                    </p>
                    {batch.course_name && (
                      <p className="text-xs text-gray-500">
                        {batch.course_name}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    <p className="font-medium">
                      {batch.branch_code || batch.branch}
                    </p>
                    {batch.branch_name && (
                      <p className="text-xs text-gray-500">
                        {batch.branch_name}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    <p className="font-medium">
                      {batch.trainer_name || batch.trainer}
                    </p>
                    {(batch.trainer_id || batch.trainer_code) && (
                      <p className="text-xs text-gray-500">
                        ID: {batch.trainer_id || batch.trainer_code}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {(batch.class_days || []).join(", ") || "Not set"}
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-gray-500">
                      <Clock size={15} />
                      {batch.start_time} - {batch.end_time}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      {batch.student_count ?? 0}/{batch.capacity}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(
                        batch.status
                      )}`}
                    >
                      {batch.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setViewingBatch(batch);
                          setViewModalOpen(true);
                        }}
                        className="rounded-md p-2 text-blue-600 hover:bg-blue-50"
                        title="View"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditModal(batch)}
                        className="rounded-md p-2 text-amber-600 hover:bg-amber-50"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(batch)}
                        className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* CREATE / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {editingBatch ? "Edit Batch" : "Create Batch"}
              </h2>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Batch Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border px-4 py-2.5 outline-none focus:border-blue-500"
                  placeholder="Example: MERN Stack Morning Batch"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Course Code
                  </label>
                  <input
                    type="text"
                    name="course_code"
                    value={form.course_code}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5 uppercase"
                    placeholder="e.g. CRS-101"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Branch Code
                  </label>
                  <input
                    type="text"
                    name="branch_code"
                    value={form.branch_code}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5 uppercase"
                    placeholder="e.g. BOR-001"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Trainer ID
                  </label>
                  <input
                    type="text"
                    name="trainer_id"
                    value={form.trainer_id}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5 uppercase"
                    placeholder="e.g. TRN-BOR-0001"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Class Days
                </label>

                <div className="flex flex-wrap gap-2">
                  {DAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        form.class_days.includes(day)
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Start Time
                  </label>
                  <input
                    type="time"
                    name="start_time"
                    value={form.start_time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    End Time
                  </label>
                  <input
                    type="time"
                    name="end_time"
                    value={form.end_time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    min="1"
                    value={form.capacity}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border px-4 py-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Status
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border px-4 py-2.5"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t pt-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border px-5 py-2.5 text-sm font-medium hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingBatch
                    ? "Update Batch"
                    : "Create Batch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewModalOpen && viewingBatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-xl font-semibold">Batch Details</h2>

              <button
                type="button"
                onClick={() => setViewModalOpen(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <Detail label="Batch Name" value={viewingBatch.name} />
              <Detail label="Batch Code" value={viewingBatch.code} />
              <Detail
                label="Course Code"
                value={viewingBatch.course_code || viewingBatch.course}
              />
              <Detail label="Course Name" value={viewingBatch.course_name} />
              <Detail
                label="Branch Code"
                value={viewingBatch.branch_code || viewingBatch.branch}
              />
              <Detail label="Branch Name" value={viewingBatch.branch_name} />
              <Detail
                label="Trainer ID"
                value={viewingBatch.trainer_id || viewingBatch.trainer_code}
              />
              <Detail
                label="Trainer"
                value={viewingBatch.trainer_name || viewingBatch.trainer}
              />
              <Detail
                label="Class Days"
                value={(viewingBatch.class_days || []).join(", ")}
              />
              <Detail
                label="Schedule"
                value={`${viewingBatch.start_time} - ${viewingBatch.end_time}`}
              />
              <Detail label="Capacity" value={viewingBatch.capacity} />
              <Detail label="Status" value={viewingBatch.status} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div className="flex justify-between gap-4 border-b pb-3">
    <span className="text-sm text-gray-500">{label}</span>
    <span className="text-right text-sm font-medium text-gray-800">
      {value ?? "-"}
    </span>
  </div>
);

export default Batches;
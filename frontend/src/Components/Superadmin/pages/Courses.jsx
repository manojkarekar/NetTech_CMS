import { useCallback, useEffect, useMemo, useState } from "react";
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
  Loader2,
  AlertCircle,
} from "lucide-react";

import { createCourseRequest,deleteCourseRequest,fetchCoursesRequest,updateCourseRequest } from "../../../Services/courseService";

const emptyForm = {
  name: "",
  code: "",
  duration: "",
  category: "Technology",
  fee: "",
  status: "Active",
};

function normalizeCourse(raw) {
  return {
    id: raw.id,
    name: raw.name ?? raw.course_name ?? "",
    code: raw.code ?? raw.course_code ?? "",
    duration: raw.duration ?? "",
    category: raw.category ?? "Technology",
    fee: Number(raw.fee ?? raw.course_fee ?? 0),
    status: raw.status ?? (raw.is_active === false ? "Inactive" : "Active"),
  };
}

// ================= COURSE MODAL =================

function CourseModal({ show, onClose, onSave, editingCourse, saving, error }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!show) return;
    setForm(
      editingCourse
        ? {
            name: editingCourse.name || "",
            code: editingCourse.code || "",
            duration: editingCourse.duration || "",
            category: editingCourse.category || "Technology",
            fee: String(editingCourse.fee ?? ""),
            status: editingCourse.status || "Active",
          }
        : emptyForm
    );
  }, [editingCourse, show]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      duration: form.duration,
      category: form.category,
      fee: Number(form.fee),
      status: form.status,
    };
    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingCourse ? "Edit Course" : "Add New Course"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {editingCourse
                ? "Update course details. Course code is locked."
                : "Course code is auto-generated on save (e.g. CRS-101)."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Course Name *
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter course name"
              className={inputClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course Code
              </label>
              <input
                name="code"
                value={editingCourse ? form.code : "Auto-generated"}
                readOnly
                disabled
                className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Duration *
              </label>
              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select Duration</option>
                {[
                  "1 month",
                  "2 months",
                  "3 months",
                  "4 months",
                  "6 months",
                  "9 months",
                  "12 months",
                ].map((duration) => (
                  <option key={duration} value={duration}>
                    {duration}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Technology">Technology</option>
                <option value="Professional">Professional</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course Fee (₹) *
              </label>
              <input
                type="number"
                name="fee"
                value={form.fee}
                onChange={handleChange}
                placeholder="Enter course fee"
                min="0"
                step="0.01"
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

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A] disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              {editingCourse ? "Save Changes" : "Add Course"}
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
        styles[status] || styles.Inactive
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN COURSES COMPONENT =================

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [viewCourse, setViewCourse] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchCoursesRequest();
      const items = Array.isArray(data) ? data : data?.results || [];
      setCourses(items.map(normalizeCourse));
    } catch (err) {
      setError(err?.message || "Failed to load courses.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesSearch =
        !query ||
        course.name.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || course.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [courses, search, statusFilter]);

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredCourses.slice(start, start + itemsPerPage);
  }, [filteredCourses, currentPage]);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const openAddModal = () => {
    setEditingCourse(null);
    setModalError("");
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (course) => {
    setEditingCourse(course);
    setModalError("");
    setShowModal(true);
    setActiveMenu(null);
    setViewCourse(null);
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditingCourse(null);
    setModalError("");
  };

  const handleSaveCourse = async (payload) => {
    setSaving(true);
    setModalError("");
    try {
      if (editingCourse) {
        const updated = await updateCourseRequest(editingCourse.id, payload);
        const normalized = normalizeCourse(
          updated || { ...editingCourse, ...payload }
        );
        setCourses((prev) =>
          prev.map((course) =>
            course.id === editingCourse.id ? normalized : course
          )
        );
      } else {
        const created = await createCourseRequest(payload);
        const normalized = normalizeCourse(created);
        setCourses((prev) => [normalized, ...prev]);
        setCurrentPage(1);
      }
      setShowModal(false);
      setEditingCourse(null);
    } catch (err) {
      setModalError(err?.message || "Failed to save course.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    setError("");
    try {
      await deleteCourseRequest(id);
      setCourses((prev) => prev.filter((course) => course.id !== id));
      setActiveMenu(null);
      setViewCourse(null);
    } catch (err) {
      setError(err?.message || "Failed to delete course.");
    }
  };

  const handleExport = () => {
    const headers = [
      "Course Name",
      "Course Code",
      "Duration",
      "Category",
      "Course Fee",
      "Status",
    ];

    const rows = filteredCourses.map((course) => [
      course.name,
      course.code,
      course.duration,
      course.category,
      course.fee,
      course.status,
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
    link.download = "nettech-courses.csv";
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
          <span className="font-semibold text-slate-800">Courses</span>
        </div>

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Courses
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Maintain the institute course catalog and delivery options.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Course
          </button>
        </div>

        {/* ERROR BANNER */}
        {error && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={loadCourses}
              className="font-semibold underline hover:text-red-900"
            >
              Retry
            </button>
          </div>
        )}

        {/* COURSE TABLE */}
        <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* TOOLBAR */}
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  type="text"
                  placeholder="Search courses..."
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
                  className={`${selectClass} w-full sm:w-[120px]`}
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
              disabled={filteredCourses.length === 0}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {[
                    "Course Name",
                    "Course Code",
                    "Duration",
                    "Category",
                    "Course Fee",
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
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      <div className="inline-flex items-center gap-2">
                        <Loader2
                          size={16}
                          className="animate-spin text-[#217C91]"
                        />
                        Loading courses...
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedCourses.map((course) => (
                    <tr
                      key={course.id}
                      className="transition hover:bg-[#F8FAFA]"
                    >
                      <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                        {course.name}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {course.code}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {course.duration}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {course.category}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                        ₹{Number(course.fee).toLocaleString("en-IN")}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={course.status} />
                      </td>
                      <td className="relative px-3 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === course.id ? null : course.id
                            );
                          }}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {activeMenu === course.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setViewCourse(course);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} />
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() => openEditModal(course)}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Pencil size={14} />
                              Edit Course
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(course.id)}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} />
                              Delete Course
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}

                {!loading && paginatedCourses.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No courses found. Try changing your search or filter.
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
              {filteredCourses.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredCourses.length
              )}{" "}
              of {filteredCourses.length}
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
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

        {/* FOOTER */}
        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Live catalog data
        </p>
      </div>

      {/* ADD / EDIT MODAL */}
      <CourseModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveCourse}
        editingCourse={editingCourse}
        saving={saving}
        error={modalError}
      />

      {/* VIEW COURSE MODAL */}
      {viewCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Course Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Course catalog information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewCourse(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Course Name", viewCourse.name],
                ["Course Code", viewCourse.code],
                ["Duration", viewCourse.duration],
                ["Category", viewCourse.category],
                [
                  "Course Fee",
                  `₹${Number(viewCourse.fee).toLocaleString("en-IN")}`,
                ],
                ["Status", viewCourse.status],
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
                onClick={() => setViewCourse(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => openEditModal(viewCourse)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Courses;
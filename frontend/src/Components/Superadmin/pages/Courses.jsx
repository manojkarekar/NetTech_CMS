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

// ================= SAMPLE COURSE DATA =================

const initialCourses = [
  { id: 1, name: "Full Stack Development", code: "CRS-101", duration: "6 months", category: "Technology", fee: 24000, status: "Active" },
  { id: 2, name: "Cyber Security", code: "CRS-102", duration: "3 months", category: "Technology", fee: 25250, status: "Active" },
  { id: 3, name: "Cloud Computing", code: "CRS-103", duration: "6 months", category: "Technology", fee: 26500, status: "Active" },
  { id: 4, name: "Data Science", code: "CRS-104", duration: "3 months", category: "Technology", fee: 27750, status: "Active" },
  { id: 5, name: "Digital Marketing", code: "CRS-105", duration: "6 months", category: "Professional", fee: 29000, status: "Active" },
  { id: 6, name: "Graphic Design", code: "CRS-106", duration: "3 months", category: "Professional", fee: 30250, status: "Active" },
  { id: 7, name: "Python Programming", code: "CRS-107", duration: "6 months", category: "Professional", fee: 31500, status: "Active" },
  { id: 8, name: "Java Programming", code: "CRS-108", duration: "3 months", category: "Technology", fee: 32500, status: "Active" },
  { id: 9, name: "UI/UX Design", code: "CRS-109", duration: "4 months", category: "Professional", fee: 28000, status: "Active" },
  { id: 10, name: "Web Development", code: "CRS-110", duration: "6 months", category: "Technology", fee: 35000, status: "Active" },
  { id: 11, name: "Tally with GST", code: "CRS-111", duration: "2 months", category: "Professional", fee: 18000, status: "Inactive" },
  { id: 12, name: "Advanced Excel", code: "CRS-112", duration: "2 months", category: "Professional", fee: 15000, status: "Active" },
];

const emptyForm = {
  name: "",
  code: "",
  duration: "",
  category: "Technology",
  fee: "",
  status: "Active",
};

// ================= COURSE MODAL =================

function CourseModal({ show, onClose, onSave, editingCourse }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      editingCourse
        ? { ...editingCourse, fee: String(editingCourse.fee) }
        : emptyForm
    );
  }, [editingCourse, show]);

  if (!show) return null;

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F] focus:ring-2 focus:ring-[#27899F]/10";

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, fee: Number(form.fee) });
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
              Manage institute course information.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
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
                Course Code *
              </label>
              <input
                name="code"
                value={form.code}
                onChange={handleChange}
                placeholder="e.g. CRS-113"
                className={inputClass}
                required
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
                {["1 month", "2 months", "3 months", "4 months", "6 months", "9 months", "12 months"].map((duration) => (
                  <option key={duration}>{duration}</option>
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
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
            >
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
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN COURSES COMPONENT =================

function Courses() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [viewCourse, setViewCourse] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  // SEARCH AND FILTER

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const query = search.toLowerCase();

      const matchesSearch =
        course.name.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || course.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [courses, search, statusFilter]);

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);

  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ADD COURSE

  const openAddModal = () => {
    setEditingCourse(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  // EDIT COURSE

  const openEditModal = (course) => {
    setEditingCourse(course);
    setShowModal(true);
    setActiveMenu(null);
    setViewCourse(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCourse(null);
  };

  // SAVE COURSE

  const handleSaveCourse = (form) => {
    if (editingCourse) {
      setCourses((prev) =>
        prev.map((course) =>
          course.id === editingCourse.id
            ? { ...course, ...form }
            : course
        )
      );
    } else {
      setCourses((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // DELETE COURSE

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    setCourses((prev) => prev.filter((course) => course.id !== id));
    setActiveMenu(null);
    setViewCourse(null);
  };

  // CSV EXPORT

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
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Course
          </button>
        </div>

        {/* COURSE TABLE */}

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
                  placeholder="Search courses..."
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
                {paginatedCourses.map((course) => (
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

                    {/* ACTIONS */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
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
                            onClick={() => openEditModal(course)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Course
                          </button>

                          <button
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
                ))}

                {paginatedCourses.length === 0 && (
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

      <CourseModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSaveCourse}
        editingCourse={editingCourse}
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
                ["Course Fee", `₹${Number(viewCourse.fee).toLocaleString("en-IN")}`],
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
                onClick={() => setViewCourse(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              <button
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

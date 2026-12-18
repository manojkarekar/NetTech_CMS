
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
} from "lucide-react";

// ================= SAMPLE EXAM DATA =================

const initialExams = [
  { id: 1, student: "Aarav Sharma", branch: "Thane", course: "Full Stack Development", assessment: "Module Assessment", score: 60, date: "16 Dec 2026", status: "Passed" },
  { id: 2, student: "Ishita Patel", branch: "Andheri", course: "Cyber Security", assessment: "Module Assessment", score: 69, date: "14 Dec 2026", status: "Passed" },
  { id: 3, student: "Rohan Mehta", branch: "Borivali", course: "Cloud Computing", assessment: "Module Assessment", score: 78, date: "12 Dec 2026", status: "Passed" },
  { id: 4, student: "Ananya Desai", branch: "Dadar", course: "Data Science", assessment: "Module Assessment", score: 87, date: "10 Dec 2026", status: "Passed" },
  { id: 5, student: "Vedant Joshi", branch: "Navi Mumbai", course: "Digital Marketing", assessment: "Module Assessment", score: 96, date: "08 Dec 2026", status: "Passed" },
  { id: 6, student: "Meera Nair", branch: "Panvel", course: "Graphic Design", assessment: "Module Assessment", score: 64, date: "06 Dec 2026", status: "Passed" },
  { id: 7, student: "Kabir Shah", branch: "Thane", course: "Python Programming", assessment: "Module Assessment", score: 73, date: "04 Dec 2026", status: "Passed" },
  { id: 8, student: "Aditi Rao", branch: "Andheri", course: "Full Stack Development", assessment: "Final Assessment", score: 82, date: "02 Dec 2026", status: "Passed" },
  { id: 9, student: "Neha Patil", branch: "Borivali", course: "Data Science", assessment: "Module Assessment", score: 32, date: "30 Nov 2026", status: "Failed" },
  { id: 10, student: "Rahul Verma", branch: "Dadar", course: "Cyber Security", assessment: "Final Assessment", score: 88, date: "28 Nov 2026", status: "Passed" },
  { id: 11, student: "Priya Shah", branch: "Navi Mumbai", course: "Cloud Computing", assessment: "Module Assessment", score: 55, date: "26 Nov 2026", status: "Passed" },
  { id: 12, student: "Omkar Patil", branch: "Panvel", course: "Python Programming", assessment: "Module Assessment", score: 38, date: "24 Nov 2026", status: "Failed" },
  { id: 13, student: "Sahil Khan", branch: "Thane", course: "Graphic Design", assessment: "Final Assessment", score: 80, date: "22 Nov 2026", status: "Passed" },
  { id: 14, student: "Pooja Nair", branch: "Andheri", course: "Digital Marketing", assessment: "Module Assessment", score: 68, date: "20 Nov 2026", status: "Passed" },
  { id: 15, student: "Karan Mehta", branch: "Borivali", course: "Full Stack Development", assessment: "Module Assessment", score: 42, date: "18 Nov 2026", status: "Failed" },
  { id: 16, student: "Sneha Desai", branch: "Dadar", course: "Cloud Computing", assessment: "Final Assessment", score: 94, date: "16 Nov 2026", status: "Passed" },
  { id: 17, student: "Dev Joshi", branch: "Navi Mumbai", course: "Data Science", assessment: "Module Assessment", score: 76, date: "14 Nov 2026", status: "Passed" },
  { id: 18, student: "Mira Shah", branch: "Panvel", course: "Cyber Security", assessment: "Module Assessment", score: 28, date: "12 Nov 2026", status: "Failed" },
  { id: 19, student: "Aryan Rao", branch: "Thane", course: "Digital Marketing", assessment: "Final Assessment", score: 90, date: "10 Nov 2026", status: "Passed" },
  { id: 20, student: "Tara Kulkarni", branch: "Andheri", course: "Graphic Design", assessment: "Module Assessment", score: 83, date: "08 Nov 2026", status: "Passed" },
  { id: 21, student: "Nikhil More", branch: "Borivali", course: "Python Programming", assessment: "Module Assessment", score: 36, date: "06 Nov 2026", status: "Failed" },
  { id: 22, student: "Riya Sharma", branch: "Dadar", course: "Full Stack Development", assessment: "Final Assessment", score: 72, date: "04 Nov 2026", status: "Passed" },
  { id: 23, student: "Aditya Nair", branch: "Navi Mumbai", course: "Cyber Security", assessment: "Module Assessment", score: 95, date: "02 Nov 2026", status: "Passed" },
  { id: 24, student: "Sana Patil", branch: "Panvel", course: "Data Science", assessment: "Module Assessment", score: 42, date: "30 Oct 2026", status: "Failed" },
];

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const emptyForm = {
  student: "",
  branch: "Thane",
  course: "",
  assessment: "Module Assessment",
  score: 0,
  date: "",
};

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const styles = {
    Passed: "bg-[#E7F5EF] text-[#176A50]",
    Failed: "bg-[#FCEAEA] text-[#B42318]",
    Pending: "bg-[#FFF3D9] text-[#956313]",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= ADD / EDIT MODAL =================

function ExamModal({ show, onClose, onSave, editingExam }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setForm(
      editingExam
        ? { ...editingExam, score: String(editingExam.score) }
        : { ...emptyForm }
    );
  }, [editingExam, show]);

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

    const score = Number(form.score);

    if (score < 0 || score > 100) {
      alert("Score must be between 0 and 100.");
      return;
    }

    onSave({
      ...form,
      score,
      status: score >= 35 ? "Passed" : "Failed",
      date: editingExam?.date || new Date(form.date + "T00:00:00").toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-[#203D4C]">
              {editingExam ? "Edit Exam Result" : "Add Exam Result"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage student examination results.
            </p>
          </div>

          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              Student Name *
            </label>
            <input
              name="student"
              value={form.student}
              onChange={handleChange}
              placeholder="Enter student name"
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
                {branches.map((branch) => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Course *
              </label>
              <input
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="Enter course"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Assessment *
              </label>
              <select
                name="assessment"
                value={form.assessment}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Module Assessment</option>
                <option>Final Assessment</option>
                <option>Practical Assessment</option>
                <option>Mock Examination</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Score (%) *
              </label>
              <input
                type="number"
                name="score"
                value={form.score}
                onChange={handleChange}
                min="0"
                max="100"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700">
                Examination Date *
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                required={!editingExam}
              />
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
              {editingExam ? "Save Changes" : "Add Exam Result"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ================= MAIN COMPONENT =================

function Examinations() {
  const [exams, setExams] = useState(initialExams);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingExam, setEditingExam] = useState(null);
  const [viewExam, setViewExam] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  // SEARCH, FILTER AND SORT

  const filteredExams = useMemo(() => {
    let result = exams.filter((exam) => {
      const query = search.toLowerCase();

      const matchesSearch =
        exam.student.toLowerCase().includes(query) ||
        exam.branch.toLowerCase().includes(query) ||
        exam.course.toLowerCase().includes(query) ||
        exam.assessment.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || exam.status === statusFilter;

      const matchesBranch =
        branchFilter === "All" || exam.branch === branchFilter;

      return matchesSearch && matchesStatus && matchesBranch;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [exams, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredExams.length / itemsPerPage);

  const paginatedExams = filteredExams.slice(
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
    setEditingExam(null);
    setShowModal(true);
    setActiveMenu(null);
  };

  const openEditModal = (exam) => {
    setEditingExam(exam);
    setShowModal(true);
    setActiveMenu(null);
    setViewExam(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingExam(null);
  };

  const handleSave = (form) => {
    if (editingExam) {
      setExams((prev) =>
        prev.map((exam) =>
          exam.id === editingExam.id
            ? { ...exam, ...form }
            : exam
        )
      );
    } else {
      setExams((prev) => [
        ...prev,
        { ...form, id: Date.now() },
      ]);
      setCurrentPage(1);
    }

    closeModal();
  };

  // DELETE

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this exam result?")) {
      return;
    }

    setExams((prev) => prev.filter((exam) => exam.id !== id));
    setActiveMenu(null);
    setViewExam(null);
  };

  // CSV EXPORT

  const handleExport = () => {
    const headers = [
      "Student",
      "Branch",
      "Course",
      "Assessment",
      "Score",
      "Date",
      "Status",
    ];

    const rows = filteredExams.map((exam) => [
      exam.student,
      exam.branch,
      exam.course,
      exam.assessment,
      `${exam.score}%`,
      exam.date,
      exam.status,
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
    link.download = "nettech-examination-results.csv";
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
          <span className="font-semibold text-slate-800">Examinations</span>
        </div>

        {/* PAGE HEADER */}

        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Examinations
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Manage assessment results and examination performance.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#217C91] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#19677A]"
          >
            <Plus size={16} />
            Add Exam Result
          </button>
        </div>

        {/* TABLE */}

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
                  placeholder="Search examinations..."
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
                  <option value="Passed">Passed</option>
                  <option value="Failed">Failed</option>
                  <option value="Pending">Pending</option>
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

          {/* EXAM TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Student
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
                    Course
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Assessment
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Score %
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Date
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
                {paginatedExams.map((exam) => (
                  <tr
                    key={exam.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                      {exam.student}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {exam.branch}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {exam.course}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {exam.assessment}
                    </td>

                    <td className="px-3 py-3.5 text-xs text-slate-600">
                      {exam.score}
                    </td>

                    <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-600">
                      {exam.date}
                    </td>

                    <td className="px-3 py-3.5">
                      <StatusBadge status={exam.status} />
                    </td>

                    {/* ACTIONS */}

                    <td className="relative px-3 py-3.5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenu(
                            activeMenu === exam.id ? null : exam.id
                          );
                        }}
                        className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {activeMenu === exam.id && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                        >
                          <button
                            onClick={() => {
                              setViewExam(exam);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={14} />
                            View Details
                          </button>

                          <button
                            onClick={() => openEditModal(exam)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={14} />
                            Edit Result
                          </button>

                          <button
                            onClick={() => handleDelete(exam.id)}
                            className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete Result
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}

                {paginatedExams.length === 0 && (
                  <tr>
                    <td
                      colSpan="8"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No examination records found.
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
              {filteredExams.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(
                currentPage * itemsPerPage,
                filteredExams.length
              )}{" "}
              of {filteredExams.length}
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
          Nettech India Institute · Sample data · Changes last for this session only
        </p>
      </div>

      {/* ADD / EDIT MODAL */}

      <ExamModal
        show={showModal}
        onClose={closeModal}
        onSave={handleSave}
        editingExam={editingExam}
      />

      {/* VIEW DETAILS MODAL */}

      {viewExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Examination Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Student examination result
                </p>
              </div>

              <button
                onClick={() => setViewExam(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Student", viewExam.student],
                ["Branch", viewExam.branch],
                ["Course", viewExam.course],
                ["Assessment", viewExam.assessment],
                ["Score", `${viewExam.score}%`],
                ["Date", viewExam.date],
                ["Status", viewExam.status],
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
                onClick={() => setViewExam(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
              >
                Close
              </button>

              <button
                onClick={() => openEditModal(viewExam)}
                className="rounded-lg bg-[#217C91] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
              >
                Edit Result
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Examinations;

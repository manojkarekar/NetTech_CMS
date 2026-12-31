import { useCallback, useEffect, useMemo, useState } from "react";
import {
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
  X,
  ShieldAlert,
} from "lucide-react";
import examinationService from "../../../Services/examinationService"; 

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

function extractList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function formatDisplayDate(rawDate) {
  if (!rawDate) return "—";
  const parsed = new Date(`${String(rawDate).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(rawDate);
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function normalizeExamRecord(item) {
  const maxMarks = Number(item.max_marks ?? 100) || 100;
  const obtained =
    item.obtained_marks === null || item.obtained_marks === undefined
      ? null
      : Number(item.obtained_marks);

  const percentage =
    item.percentage !== undefined && item.percentage !== null
      ? Number(item.percentage)
      : obtained !== null
      ? Number(((obtained / maxMarks) * 100).toFixed(2))
      : null;

  let uiStatus = "Pending";
  if (item.status === "PUBLISHED" && percentage !== null) {
    uiStatus = percentage >= 35 ? "Passed" : "Failed";
  } else if (item.status === "CANCELLED") {
    uiStatus = "Failed";
  }

  return {
    id: item.id,
    student: item.student_name || `Student #${item.student}`,
    branch: item.branch_name || item.student_branch || "Borivali",
    course: item.course_name || item.course_title || `Course #${item.course}`,
    assessment: item.title || "Module Assessment",
    score: percentage !== null ? percentage : 0,
    obtainedMarks: obtained,
    maxMarks,
    date: formatDisplayDate(item.exam_date),
    backendStatus: item.status || "UPCOMING",
    status: uiStatus,
    remarks: item.remarks || "",
  };
}

function isForbiddenError(error) {
  const status = error?.status ?? error?.response?.status;
  if (status === 403) return true;
  const msg = String(error?.message || "").toLowerCase();
  return (
    msg.includes("403") ||
    msg.includes("forbidden") ||
    msg.includes("permission")
  );
}

function StatusBadge({ status }) {
  const styles = {
    Passed: "bg-[#E7F5EF] text-[#176A50]",
    Failed: "bg-[#FCEAEA] text-[#B42318]",
    Pending: "bg-[#FFF3D9] text-[#956313]",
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

function Examinations() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewExam, setViewExam] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  const fetchExams = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    setAccessDenied(false);

    try {
      const data = await examinationService.getStudentExaminations();
      setExams(extractList(data).map(normalizeExamRecord));
    } catch (err) {
      if (isForbiddenError(err)) {
        setAccessDenied(true);
        setExams([]);
      } else {
        setErrorMessage(
          err?.message || "Failed to load student examination results."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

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
        const cmp = a.branch.localeCompare(b.branch);
        return sortDirection === "asc" ? cmp : -cmp;
      });
    }

    return result;
  }, [exams, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredExams.length / itemsPerPage);
  const paginatedExams = filteredExams.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleBranchSort = () => {
    setSortDirection((prev) =>
      prev === "none" ? "asc" : prev === "asc" ? "desc" : "none"
    );
    setCurrentPage(1);
  };

  const handleExport = () => {
    const headers = [
      "Student",
      "Branch",
      "Course",
      "Assessment",
      "Score %",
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
        row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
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
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">Examinations</span>
        </div>

        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
            Examinations
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            View student examination results (Super Admin read-only).
          </p>
        </div>

        {accessDenied ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900 shadow-sm">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 shrink-0 text-amber-700"
                size={20}
              />
              <div>
                <h2 className="text-sm font-bold">Super Admin Access Required</h2>
                <p className="mt-1 text-xs text-amber-800">
                  Only Super Admins can view student examination results.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-3 sm:flex-row sm:items-center">
              <div className="flex flex-col flex-wrap gap-2 sm:flex-row">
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

              <button
                onClick={handleExport}
                className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Download size={15} />
                Export
              </button>
            </div>

            {errorMessage && (
              <div className="border-b border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
                {errorMessage}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                    <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                      Student
                    </th>
                    <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                      <button
                        onClick={handleBranchSort}
                        className="flex items-center gap-1.5 whitespace-nowrap hover:text-[#217C91]"
                        title="Sort by branch"
                      >
                        Branch
                        {sortDirection === "none" && <ArrowUpDown size={13} />}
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
                  {loading ? (
                    <tr>
                      <td
                        colSpan="8"
                        className="px-4 py-12 text-center text-sm text-slate-500"
                      >
                        Loading examination results...
                      </td>
                    </tr>
                  ) : (
                    paginatedExams.map((exam) => (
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
                              className="absolute right-8 top-10 z-30 w-40 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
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
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}

                  {!loading && paginatedExams.length === 0 && (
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

            <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
              <p className="text-xs text-slate-500">
                Showing{" "}
                {filteredExams.length === 0
                  ? 0
                  : (currentPage - 1) * itemsPerPage + 1}
                –{Math.min(currentPage * itemsPerPage, filteredExams.length)}{" "}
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
        )}
      </div>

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
                [
                  "Marks",
                  `${viewExam.obtainedMarks ?? "—"} / ${viewExam.maxMarks}`,
                ],
                ["Date", viewExam.date],
                ["Status", `${viewExam.status} (${viewExam.backendStatus})`],
                ...(viewExam.remarks ? [["Remarks", viewExam.remarks]] : []),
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

            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                onClick={() => setViewExam(null)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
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

export default Examinations;
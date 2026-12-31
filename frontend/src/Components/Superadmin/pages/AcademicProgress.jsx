import { useEffect, useMemo, useState } from "react";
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
  Trash2,
  X,
  Loader2,
  RefreshCw,
} from "lucide-react";

import academicProgressService from "../../../Services/academicProgressService";
import branchService from "../../../Services/branchService";

function getErrorMessage(error) {
  const data = error?.response?.data || error?.data;
  if (typeof data === "string") return data;
  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([field, messages]) => {
        const text = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);
        return `${field}: ${text}`;
      })
      .join("\n");
  }
  return error?.message || "Something went wrong.";
}

function unwrapList(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.results)) return response.results;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.results)) return response.data.results;
  return [];
}

function getBranchName(record, branches) {
  if (record.branch_name) return record.branch_name;
  if (typeof record.branch === "object" && record.branch?.name) {
    return record.branch.name;
  }
  const matched = branches.find(
    (b) => String(b.id) === String(record.branch_id ?? record.branch ?? "")
  );
  return matched?.name || (typeof record.branch === "string" ? record.branch : "—");
}

// ================= STATUS BADGE =================

function StatusBadge({ status }) {
  const styles =
    status === "Needs Support"
      ? "bg-[#FFF3D9] text-[#956313]"
      : "bg-[#E7F5EF] text-[#176A50]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${styles}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN COMPONENT =================

function AcademicProgress() {
  const [records, setRecords] = useState([]);
  const [branches, setBranches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [sortDirection, setSortDirection] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);

  const [viewRecord, setViewRecord] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const itemsPerPage = 7;

  const loadData = async () => {
    setError("");
    setLoading(true);
    try {
      const [progressRes, branchesRes] = await Promise.all([
        academicProgressService.getRecords(),
        branchService
          .getBranches()
          .catch(() => academicProgressService.getBranches()),
      ]);
      setRecords(unwrapList(progressRes));
      setBranches(unwrapList(branchesRes));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= SEARCH, FILTER AND SORT =================

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = records.filter((record) => {
      const branchLabel = getBranchName(record, branches);

      const matchesSearch =
        !query ||
        String(record.student || "").toLowerCase().includes(query) ||
        branchLabel.toLowerCase().includes(query) ||
        String(record.course || "").toLowerCase().includes(query) ||
        String(record.trainer || "").toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || record.status === statusFilter;

      const matchesBranch =
        branchFilter === "All" ||
        String(record.branch_id ?? record.branch ?? "") === branchFilter ||
        branchLabel === branchFilter;

      return matchesSearch && matchesStatus && matchesBranch;
    });

    if (sortDirection !== "none") {
      result = [...result].sort((a, b) => {
        const comparison = getBranchName(a, branches).localeCompare(
          getBranchName(b, branches)
        );
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [records, branches, search, statusFilter, branchFilter, sortDirection]);

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ================= BRANCH SORT =================

  const handleBranchSort = () => {
    setSortDirection((prev) => {
      if (prev === "none") return "asc";
      if (prev === "asc") return "desc";
      return "none";
    });
    setCurrentPage(1);
  };

  // ================= DELETE =================

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await academicProgressService.deleteRecord(id);
      setRecords((prev) => prev.filter((record) => record.id !== id));
      setActiveMenu(null);
      setViewRecord(null);
    } catch (err) {
      alert(getErrorMessage(err));
    }
  };

  // ================= CSV EXPORT =================

  const handleExport = () => {
    const headers = [
      "Student",
      "Branch",
      "Course",
      "Completion",
      "Trainer",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.student || "",
      getBranchName(record, branches),
      record.course || "",
      `${record.completion ?? 0}%`,
      record.trainer || "",
      record.status || "",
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
    link.download = "nettech-academic-progress.csv";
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
          <span className="font-semibold text-slate-800">
            Academic Progress
          </span>
        </div>

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
              Academic Progress
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Track coursework, completion and academic standing.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
            <span className="whitespace-pre-wrap">{error}</span>
            <button
              type="button"
              onClick={loadData}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        {/* TABLE CONTAINER */}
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
                  placeholder="Search academic progress..."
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
                  className={`${selectClass} w-full sm:w-[125px]`}
                >
                  <option value="All">All Statuses</option>
                  <option value="On Track">On Track</option>
                  <option value="Needs Support">Needs Support</option>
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
                    <option key={branch.id} value={String(branch.id)}>
                      {branch.name}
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
              type="button"
              onClick={handleExport}
              className="flex h-[38px] items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export
            </button>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Student
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBranchSort();
                      }}
                      className="flex items-center gap-1.5 whitespace-nowrap transition hover:text-[#217C91]"
                      title="Sort branches"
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
                    Completion %
                  </th>

                  <th className="px-3 py-3.5 text-[11px] font-semibold text-slate-600 sm:px-3.5">
                    Trainer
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
                    <td colSpan="7" className="px-4 py-12 text-center">
                      <div className="inline-flex items-center gap-2 text-xs text-slate-500">
                        <Loader2 size={16} className="animate-spin" />
                        Loading academic progress...
                      </div>
                    </td>
                  </tr>
                ) : paginatedRecords.length > 0 ? (
                  paginatedRecords.map((record) => (
                    <tr
                      key={record.id}
                      className="transition hover:bg-[#F8FAFA]"
                    >
                      <td className="px-3 py-3.5 text-xs font-semibold text-[#203D4C]">
                        {record.student}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {getBranchName(record, branches)}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {record.course}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {record.completion}
                      </td>
                      <td className="px-3 py-3.5 text-xs text-slate-600">
                        {record.trainer}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={record.status} />
                      </td>
                      <td className="relative px-3 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenu(
                              activeMenu === record.id ? null : record.id
                            );
                          }}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={18} />
                        </button>

                        {activeMenu === record.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-8 top-10 z-30 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setViewRecord(record);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={14} />
                              View Details
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(record.id)}
                              className="flex w-full items-center gap-2 px-3 py-2.5 text-xs text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} />
                              Delete Record
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No academic progress records found.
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
              {filteredRecords.length === 0
                ? 0
                : (currentPage - 1) * itemsPerPage + 1}
              –
              {Math.min(currentPage * itemsPerPage, filteredRecords.length)} of{" "}
              {filteredRecords.length}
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
      </div>

      {/* VIEW DETAILS MODAL */}
      {viewRecord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setViewRecord(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Academic Progress Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Student academic information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Student", viewRecord.student],
                ["Branch", getBranchName(viewRecord, branches)],
                ["Course", viewRecord.course],
                ["Completion", `${viewRecord.completion ?? 0}%`],
                ["Trainer", viewRecord.trainer],
                ["Status", viewRecord.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {value || "—"}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={() => setViewRecord(null)}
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

export default AcademicProgress;
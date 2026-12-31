import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Download,
  ChevronDown,
  MoreHorizontal,
  X,
  ShieldAlert,
} from "lucide-react";
import reportService from "../../../Services/reportService"; 

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const defaultColumnsByType = {
  Admissions: [
    { key: "applicant", label: "Applicant" },
    { key: "branch", label: "Branch" },
    { key: "course", label: "Course" },
    { key: "source", label: "Source" },
    { key: "date", label: "Admission Date", date: true },
    { key: "status", label: "Status", badge: true },
  ],
  Students: [
    { key: "studentId", label: "Student ID" },
    { key: "name", label: "Student Name" },
    { key: "branch", label: "Branch" },
    { key: "course", label: "Course" },
    { key: "contact", label: "Contact" },
    { key: "feeStatus", label: "Fee Status", badge: true },
  ],
  Employees: [
    { key: "employee", label: "Employee" },
    { key: "department", label: "Department" },
    { key: "branch", label: "Branch" },
    { key: "designation", label: "Designation" },
    { key: "status", label: "Status", badge: true },
  ],
  "Fees & Payments": [
    { key: "receiptId", label: "Receipt ID" },
    { key: "student", label: "Student" },
    { key: "branch", label: "Branch" },
    { key: "amount", label: "Amount" },
    { key: "method", label: "Payment Method" },
    { key: "status", label: "Status", badge: true },
  ],
};

const reportTypes = Object.keys(defaultColumnsByType);

const SUPER_ADMIN_CODES = new Set([
  "SUPER_ADMIN",
  "SUPERADMIN",
  "SUPER_ADMINISTRATOR",
  "SUPER_ADMINISTRATOR_ROLE",
]);

function normalizeRoleCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function collectRoleHints(node, out) {
  if (!node) return;
  if (typeof node === "string") {
    out.push(node);
    return;
  }
  if (Array.isArray(node)) {
    node.forEach((item) => collectRoleHints(item, out));
    return;
  }
  if (typeof node === "object") {
    if (node.is_superuser === true || node.isSuperuser === true) {
      out.push("SUPER_ADMIN");
    }
    ["role", "role_code", "roleCode", "code", "name", "role_name", "roleName"].forEach(
      (key) => {
        if (typeof node[key] === "string") out.push(node[key]);
      }
    );
    ["roles", "assignments", "user_roles", "branches", "user"].forEach((key) => {
      if (node[key]) collectRoleHints(node[key], out);
    });
  }
}

function checkIsSuperAdmin() {
  const hints = [];

  for (const key of ["cms_user", "user", "auth_user", "roles", "user_roles"]) {
    const raw = localStorage.getItem(key) || sessionStorage.getItem(key);
    if (!raw) continue;
    try {
      collectRoleHints(JSON.parse(raw), hints);
    } catch {
      hints.push(raw);
    }
  }

  if (hints.some((hint) => SUPER_ADMIN_CODES.has(normalizeRoleCode(hint)))) {
    return true;
  }

  const hasCmsToken = Boolean(
    localStorage.getItem("cms_access_token") || localStorage.getItem("token")
  );
  const onSuperAdminRoute = window.location.pathname
    .toLowerCase()
    .startsWith("/superadmin");

  return hasCmsToken && onSuperAdminRoute;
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

const formatDate = (date) => {
  if (!date) return "-";
  const parsed = new Date(`${String(date).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return String(date);

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount) => {
  const numeric = Number(amount);
  if (Number.isNaN(numeric)) return String(amount ?? "-");
  return `₹${numeric.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
};

function StatusBadge({ status }) {
  const normalized = String(status || "").toLowerCase();
  const style =
    normalized === "confirmed" ||
    normalized === "active" ||
    normalized === "paid"
      ? "bg-[#E7F5EF] text-[#176A50]"
      : normalized === "in review" || normalized === "pending"
      ? "bg-[#FFF2DA] text-[#946315]"
      : "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function Reports() {
  const isSuperAdmin = useMemo(() => checkIsSuperAdmin(), []);

  const [reportType, setReportType] = useState("Admissions");
  const [selectedBranch, setSelectedBranch] = useState("All Branches");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [columns, setColumns] = useState(defaultColumnsByType.Admissions);
  const [rows, setRows] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [viewRecord, setViewRecord] = useState(null);

  const loadPreview = useCallback(async () => {
    if (!isSuperAdmin) {
      setAccessDenied(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setAccessDenied(false);

    try {
      const response = await reportService.getPreview({
        type: reportType,
        branch: selectedBranch,
        fromDate,
        toDate,
      });

      const apiColumns =
        Array.isArray(response?.columns) && response.columns.length > 0
          ? response.columns
          : defaultColumnsByType[reportType] || [];
      const apiRows = Array.isArray(response?.results)
        ? response.results
        : Array.isArray(response?.data)
        ? response.data
        : [];

      setColumns(apiColumns);
      setRows(apiRows);
      setTotalCount(
        typeof response?.count === "number" ? response.count : apiRows.length
      );
    } catch (err) {
      if (isForbiddenError(err)) {
        setAccessDenied(true);
        setRows([]);
        setTotalCount(0);
      } else {
        setColumns(defaultColumnsByType[reportType] || []);
        setRows([]);
        setTotalCount(0);
        setErrorMessage(err?.message || "Failed to load report preview.");
      }
    } finally {
      setLoading(false);
    }
  }, [isSuperAdmin, reportType, selectedBranch, fromDate, toDate]);

  useEffect(() => {
    loadPreview();
  }, [loadPreview]);

  const downloadCSV = async () => {
    if (!isSuperAdmin) {
      setAccessDenied(true);
      return;
    }

    setDownloading(true);
    setErrorMessage("");

    try {
      await reportService.downloadCsv({
        type: reportType,
        branch: selectedBranch,
        fromDate,
        toDate,
      });
    } catch (err) {
      if (isForbiddenError(err)) {
        setAccessDenied(true);
      } else {
        setErrorMessage(err?.message || "Failed to export CSV report.");
      }
    } finally {
      setDownloading(false);
    }
  };

  if (accessDenied) {
    return (
      <div className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7">
        <div className="mx-auto max-w-[1600px]">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900 shadow-sm">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 shrink-0 text-amber-700" size={20} />
              <div>
                <h2 className="text-sm font-bold">Super Admin Access Required</h2>
                <p className="mt-1 text-xs text-amber-800">
                  Reports and analytics can only be viewed or exported by Super Admins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const selectClass =
    "h-[38px] w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  const previewRows = rows.slice(0, 7);

  return (
    <div className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">
            Reports & Analytics
          </span>
        </div>

        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Filter institute records and download a report for your selected branch or date range.
          </p>
        </div>

        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263F4C]">
                Report type
              </label>
              <div className="relative">
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className={selectClass}
                >
                  {reportTypes.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263F4C]">
                Branch
              </label>
              <div className="relative">
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className={selectClass}
                >
                  <option value="All Branches">All Branches</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263F4C]">
                From
              </label>
              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) => setFromDate(e.target.value)}
                className={selectClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263F4C]">
                To
              </label>
              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => setToDate(e.target.value)}
                className={selectClass}
              />
            </div>

            <button
              onClick={downloadCSV}
              disabled={downloading || loading || totalCount === 0}
              className="flex h-[38px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#217C91] px-4 text-xs font-semibold text-white transition hover:bg-[#19677A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download size={15} />
              {downloading ? "Exporting..." : "Download CSV"}
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-4">
            <h2 className="text-sm font-bold text-[#203D4C]">Report Preview</h2>
            <p className="mt-1 text-xs text-slate-500">
              {totalCount} matching records · showing first {previewRows.length}
            </p>
          </div>

          {errorMessage && (
            <div className="border-b border-red-100 bg-red-50 px-4 py-3 text-xs text-red-700">
              {errorMessage}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className="px-3.5 py-3 text-[11px] font-semibold text-slate-600"
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="px-3.5 py-3 text-center text-[11px] font-semibold text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {loading ? (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      Loading report preview...
                    </td>
                  </tr>
                ) : (
                  previewRows.map((item, idx) => (
                    <tr
                      key={item.id ?? `${reportType}-${idx}`}
                      className="transition hover:bg-[#F8FAFA]"
                    >
                      {columns.map((column) => (
                        <td
                          key={column.key}
                          className="px-3.5 py-3.5 text-xs text-slate-600"
                        >
                          {column.badge ? (
                            <StatusBadge status={item[column.key]} />
                          ) : column.date ? (
                            <span className="whitespace-nowrap">
                              {formatDate(item[column.key])}
                            </span>
                          ) : column.key === "amount" ? (
                            formatAmount(item[column.key])
                          ) : (
                            <span
                              className={
                                ["applicant", "employee", "name"].includes(
                                  column.key
                                )
                                  ? "font-semibold text-[#203D4C]"
                                  : ""
                              }
                            >
                              {item[column.key] ?? "-"}
                            </span>
                          )}
                        </td>
                      ))}

                      <td className="px-3.5 py-3.5 text-center">
                        <button
                          onClick={() => setViewRecord(item)}
                          className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
                          title="View details"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}

                {!loading && previewRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="px-4 py-12 text-center text-sm text-slate-500"
                    >
                      No records found for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Live API connected to /reports/preview/
        </p>
      </div>

      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Record Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">{reportType}</p>
              </div>

              <button
                onClick={() => setViewRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {columns.map((column) => (
                <div
                  key={column.key}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{column.label}</span>
                  <span className="text-right font-semibold text-slate-800">
                    {column.date
                      ? formatDate(viewRecord[column.key])
                      : column.key === "amount"
                      ? formatAmount(viewRecord[column.key])
                      : viewRecord[column.key] ?? "-"}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                onClick={() => setViewRecord(null)}
                className="rounded-lg bg-[#217C91] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#19677A]"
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

export default Reports;
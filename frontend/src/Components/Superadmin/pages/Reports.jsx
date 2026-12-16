
import { useMemo, useState } from "react";
import {
  Download,
  ChevronDown,
  MoreHorizontal,
  Eye,
  X,
} from "lucide-react";

// ================= SAMPLE DATA =================

const branches = [
  "Thane",
  "Andheri",
  "Borivali",
  "Dadar",
  "Navi Mumbai",
  "Panvel",
];

const admissionData = [
  { id: 1, applicant: "Aarav Sharma", branch: "Thane", course: "Full Stack Development", source: "Walk-in", date: "2026-12-16", status: "In Review" },
  { id: 2, applicant: "Ishita Patel", branch: "Andheri", course: "Cyber Security", source: "Website", date: "2026-12-14", status: "Confirmed" },
  { id: 3, applicant: "Rohan Mehta", branch: "Borivali", course: "Cloud Computing", source: "Walk-in", date: "2026-12-12", status: "Confirmed" },
  { id: 4, applicant: "Ananya Desai", branch: "Dadar", course: "Data Science", source: "Website", date: "2026-12-10", status: "Confirmed" },
  { id: 5, applicant: "Vedant Joshi", branch: "Navi Mumbai", course: "Digital Marketing", source: "Walk-in", date: "2026-12-08", status: "Confirmed" },
  { id: 6, applicant: "Meera Nair", branch: "Panvel", course: "Graphic Design", source: "Website", date: "2026-12-06", status: "In Review" },
  { id: 7, applicant: "Kabir Shah", branch: "Thane", course: "Python Programming", source: "Walk-in", date: "2026-12-04", status: "Confirmed" },
  { id: 8, applicant: "Aditi Rao", branch: "Andheri", course: "Full Stack Development", source: "Referral", date: "2026-12-02", status: "Confirmed" },
  { id: 9, applicant: "Neha Patil", branch: "Borivali", course: "Cyber Security", source: "Website", date: "2026-11-30", status: "In Review" },
  { id: 10, applicant: "Rahul Verma", branch: "Dadar", course: "Cloud Computing", source: "Walk-in", date: "2026-11-28", status: "Confirmed" },
  { id: 11, applicant: "Priya Shah", branch: "Navi Mumbai", course: "Data Science", source: "Referral", date: "2026-11-26", status: "Confirmed" },
  { id: 12, applicant: "Om Jadhav", branch: "Panvel", course: "Digital Marketing", source: "Website", date: "2026-11-24", status: "In Review" },
  { id: 13, applicant: "Sahil Khan", branch: "Thane", course: "Graphic Design", source: "Walk-in", date: "2026-11-22", status: "Confirmed" },
  { id: 14, applicant: "Sneha Desai", branch: "Andheri", course: "Python Programming", source: "Website", date: "2026-11-20", status: "Confirmed" },
  { id: 15, applicant: "Karan Mehta", branch: "Borivali", course: "Full Stack Development", source: "Referral", date: "2026-11-18", status: "In Review" },
  { id: 16, applicant: "Tara Menon", branch: "Dadar", course: "Cyber Security", source: "Walk-in", date: "2026-11-16", status: "Confirmed" },
  { id: 17, applicant: "Dev Joshi", branch: "Navi Mumbai", course: "Cloud Computing", source: "Website", date: "2026-11-14", status: "Confirmed" },
  { id: 18, applicant: "Mira Shah", branch: "Panvel", course: "Data Science", source: "Referral", date: "2026-11-12", status: "In Review" },
  { id: 19, applicant: "Aryan Rao", branch: "Thane", course: "Digital Marketing", source: "Website", date: "2026-11-10", status: "Confirmed" },
  { id: 20, applicant: "Riya More", branch: "Andheri", course: "Graphic Design", source: "Walk-in", date: "2026-11-08", status: "Confirmed" },
  { id: 21, applicant: "Nikhil More", branch: "Borivali", course: "Python Programming", source: "Referral", date: "2026-11-06", status: "In Review" },
  { id: 22, applicant: "Pooja Nair", branch: "Dadar", course: "Full Stack Development", source: "Website", date: "2026-11-04", status: "Confirmed" },
  { id: 23, applicant: "Aditya Nair", branch: "Navi Mumbai", course: "Cyber Security", source: "Walk-in", date: "2026-11-02", status: "Confirmed" },
  { id: 24, applicant: "Sana Patil", branch: "Panvel", course: "Cloud Computing", source: "Referral", date: "2026-10-30", status: "In Review" },
];

const studentData = admissionData.map((item, index) => ({
  ...item,
  studentId: `NI-${2401 + index}`,
  name: item.applicant,
  contact: `${item.applicant.toLowerCase().replace(" ", ".")}@example.com`,
  feeStatus: index % 4 === 0 ? "Pending" : "Paid",
}));

const employeeData = [
  { id: 1, employee: "Rajesh Patil", branch: "Thane", department: "Operations", designation: "Branch Manager", status: "Active" },
  { id: 2, employee: "Priya Shah", branch: "Andheri", department: "Operations", designation: "Branch Manager", status: "Active" },
  { id: 3, employee: "Amit Deshmukh", branch: "Borivali", department: "Operations", designation: "Branch Manager", status: "Active" },
  { id: 4, employee: "Neha Kulkarni", branch: "Dadar", department: "Operations", designation: "Branch Manager", status: "Active" },
  { id: 5, employee: "Vikram Rao", branch: "Navi Mumbai", department: "Operations", designation: "Branch Manager", status: "Active" },
  { id: 6, employee: "Smita Naik", branch: "Panvel", department: "Operations", designation: "Branch Manager", status: "Active" },
];

const feeData = studentData.map((item, index) => ({
  ...item,
  receiptId: `RCP-${5020 + index}`,
  amount: 12000 + index * 420,
  method: index % 2 === 0 ? "Bank Transfer" : "UPI",
  status: index % 4 === 0 ? "Pending" : "Paid",
}));

const reportOptions = {
  Admissions: {
    data: admissionData,
    columns: [
      { key: "applicant", label: "Applicant" },
      { key: "branch", label: "Branch" },
      { key: "course", label: "Course" },
      { key: "source", label: "Source" },
      { key: "date", label: "Admission Date", date: true },
      { key: "status", label: "Status", badge: true },
    ],
  },
  Students: {
    data: studentData,
    columns: [
      { key: "studentId", label: "Student ID" },
      { key: "name", label: "Student Name" },
      { key: "branch", label: "Branch" },
      { key: "course", label: "Course" },
      { key: "contact", label: "Contact" },
      { key: "feeStatus", label: "Fee Status", badge: true },
    ],
  },
  Employees: {
    data: employeeData,
    columns: [
      { key: "employee", label: "Employee" },
      { key: "department", label: "Department" },
      { key: "branch", label: "Branch" },
      { key: "designation", label: "Designation" },
      { key: "status", label: "Status", badge: true },
    ],
  },
  "Fees & Payments": {
    data: feeData,
    columns: [
      { key: "receiptId", label: "Receipt ID" },
      { key: "student", label: "Student" },
      { key: "branch", label: "Branch" },
      { key: "amount", label: "Amount" },
      { key: "method", label: "Payment Method" },
      { key: "status", label: "Status", badge: true },
    ],
  },
};

// ================= HELPERS =================

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatusBadge({ status }) {
  const style =
    status === "Confirmed" || status === "Active" || status === "Paid"
      ? "bg-[#E7F5EF] text-[#176A50]"
      : status === "In Review" || status === "Pending"
      ? "bg-[#FFF2DA] text-[#946315]"
      : "bg-slate-100 text-slate-600";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ================= MAIN COMPONENT =================

function Reports() {
  const [reportType, setReportType] = useState("Admissions");
  const [selectedBranch, setSelectedBranch] = useState("All Branches");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [viewRecord, setViewRecord] = useState(null);

  const currentReport = reportOptions[reportType];

  // FILTER RECORDS

  const filteredData = useMemo(() => {
    return currentReport.data.filter((item) => {
      const matchesBranch =
        selectedBranch === "All Branches" ||
        item.branch === selectedBranch;

      const recordDate = item.date || "";

      const matchesFrom = !fromDate || !recordDate || recordDate >= fromDate;
      const matchesTo = !toDate || !recordDate || recordDate <= toDate;

      return matchesBranch && matchesFrom && matchesTo;
    });
  }, [currentReport, selectedBranch, fromDate, toDate]);

  // CSV EXPORT

  const downloadCSV = () => {
    if (!filteredData.length) {
      alert("No records available to export.");
      return;
    }

    const headers = currentReport.columns.map((col) => col.label);

    const rows = filteredData.map((item) =>
      currentReport.columns.map((col) => {
        const value =
          col.key === "date"
            ? formatDate(item[col.key])
            : col.key === "amount"
            ? `₹${Number(item[col.key]).toLocaleString("en-IN")}`
            : item[col.key] ?? "";

        return `"${String(value).replace(/"/g, '""')}"`;
      })
    );

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          typeof value === "string" && value.startsWith('"')
            ? value
            : `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${reportType.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-report.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const selectClass =
    "h-[38px] w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-xs font-medium text-slate-700 outline-none focus:border-[#27899F]";

  return (
    <div className="min-h-screen bg-[#F2F7F7] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* BREADCRUMB */}

        <div className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <span>Workspace</span>
          <span>›</span>
          <span className="font-semibold text-slate-800">
            Reports & Analytics
          </span>
        </div>

        {/* HEADER */}

        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#193747]">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Filter institute records and download a report for your selected branch or date range.
          </p>
        </div>

        {/* FILTER PANEL */}

        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">

            {/* REPORT TYPE */}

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
                  {Object.keys(reportOptions).map((option) => (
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

            {/* BRANCH */}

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

            {/* FROM DATE */}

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

            {/* TO DATE */}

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

            {/* DOWNLOAD */}

            <button
              onClick={downloadCSV}
              className="flex h-[38px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#217C91] px-4 text-xs font-semibold text-white transition hover:bg-[#19677A]"
            >
              <Download size={15} />
              Download CSV
            </button>
          </div>
        </div>

        {/* REPORT PREVIEW */}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-4 py-4">
            <h2 className="text-sm font-bold text-[#203D4C]">
              Report Preview
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {filteredData.length} matching records · showing first{" "}
              {Math.min(filteredData.length, 7)}
            </p>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F6F9FA]">
                  {currentReport.columns.map((column) => (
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
                {filteredData.slice(0, 7).map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-[#F8FAFA]"
                  >
                    {currentReport.columns.map((column) => (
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
                          `₹${Number(item[column.key]).toLocaleString("en-IN")}`
                        ) : (
                          <span
                            className={
                              ["applicant", "employee", "name"].includes(column.key)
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
                ))}

                {filteredData.length === 0 && (
                  <tr>
                    <td
                      colSpan={currentReport.columns.length + 1}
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

        {/* FOOTER */}

        <p className="mt-5 text-xs text-slate-500">
          Nettech India Institute · Sample data · Changes last for this session only
        </p>
      </div>

      {/* VIEW RECORD MODAL */}

      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-[#203D4C]">
                  Record Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {reportType}
                </p>
              </div>

              <button
                onClick={() => setViewRecord(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {currentReport.columns.map((column) => (
                <div
                  key={column.key}
                  className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">
                    {column.label}
                  </span>

                  <span className="text-right font-semibold text-slate-800">
                    {column.date
                      ? formatDate(viewRecord[column.key])
                      : column.key === "amount"
                      ? `₹${Number(viewRecord[column.key]).toLocaleString("en-IN")}`
                      : viewRecord[column.key]}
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

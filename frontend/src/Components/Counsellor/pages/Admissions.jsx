
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  GraduationCap,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  CalendarDays,
} from "lucide-react";

const initialAdmissions = [
  {
    id: "ADM-1001",
    student: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    course: "Full Stack Development",
    counsellor: "Vikram Desai",
    date: "2026-12-10",
    fee: 45000,
    status: "Confirmed",
  },
  {
    id: "ADM-1002",
    student: "Priya Patel",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    course: "Data Science",
    counsellor: "Vikram Desai",
    date: "2026-12-11",
    fee: 55000,
    status: "Pending",
  },
  {
    id: "ADM-1003",
    student: "Rahul Verma",
    email: "rahul@gmail.com",
    phone: "+91 98765 67890",
    course: "Python Development",
    counsellor: "Neha Shah",
    date: "2026-12-12",
    fee: 35000,
    status: "Confirmed",
  },
  {
    id: "ADM-1004",
    student: "Sneha Joshi",
    email: "sneha@gmail.com",
    phone: "+91 98765 45678",
    course: "UI/UX Design",
    counsellor: "Vikram Desai",
    date: "2026-12-13",
    fee: 30000,
    status: "Cancelled",
  },
  {
    id: "ADM-1005",
    student: "Karan Mehta",
    email: "karan@gmail.com",
    phone: "+91 98765 98765",
    course: "Digital Marketing",
    counsellor: "Neha Shah",
    date: "2026-12-14",
    fee: 25000,
    status: "Pending",
  },
];

const statusStyles = {
  Confirmed: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Cancelled: "bg-red-50 text-red-700",
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function Admissions() {
  const [admissions, setAdmissions] = useState(initialAdmissions);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedAdmission, setSelectedAdmission] = useState(null);

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((admission) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        admission.student.toLowerCase().includes(searchText) ||
        admission.id.toLowerCase().includes(searchText) ||
        admission.course.toLowerCase().includes(searchText) ||
        admission.email.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || admission.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [admissions, search, statusFilter]);

  const confirmed = admissions.filter(
    (item) => item.status === "Confirmed"
  ).length;

  const pending = admissions.filter(
    (item) => item.status === "Pending"
  ).length;

  const cancelled = admissions.filter(
    (item) => item.status === "Cancelled"
  ).length;

  const totalRevenue = admissions
    .filter((item) => item.status === "Confirmed")
    .reduce((total, item) => total + item.fee, 0);

  const updateStatus = (id, newStatus) => {
    setAdmissions((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "Admission ID",
      "Student",
      "Email",
      "Phone",
      "Course",
      "Counsellor",
      "Date",
      "Fee",
      "Status",
    ];

    const rows = filteredAdmissions.map((item) => [
      item.id,
      item.student,
      item.email,
      item.phone,
      item.course,
      item.counsellor,
      item.date,
      item.fee,
      item.status,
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
    link.download = "admissions.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Admissions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and track student admission records.
          </p>
        </div>

        <button
          onClick={() =>
            alert("Connect the Add Admission form to your backend.")
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696c]"
        >
          <Plus size={18} />
          Add Admission
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Admissions"
          value={admissions.length}
          subtitle="All admission records"
          icon={GraduationCap}
          color="bg-cyan-50 text-cyan-700"
        />

        <StatCard
          title="Confirmed"
          value={confirmed}
          subtitle="Successfully admitted"
          icon={CheckCircle}
          color="bg-emerald-50 text-emerald-700"
        />

        <StatCard
          title="Pending"
          value={pending}
          subtitle="Awaiting confirmation"
          icon={Clock}
          color="bg-amber-50 text-amber-700"
        />

        <StatCard
          title="Cancelled"
          value={cancelled}
          subtitle="Cancelled admissions"
          icon={XCircle}
          color="bg-red-50 text-red-700"
        />
      </div>

      {/* Revenue */}
      <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-sm text-slate-500">
            Confirmed Admission Revenue
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-800">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </h2>
        </div>

        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
          <GraduationCap size={24} />
        </div>
      </div>

      {/* Admission Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Admission Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage all student admissions.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search admissions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#087f83] sm:w-60"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-[#087f83] sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <button
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <Download size={17} />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Admission ID</th>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Counsellor</th>
                <th className="px-5 py-4">Admission Date</th>
                <th className="px-5 py-4">Fee</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAdmissions.map((admission) => (
                <tr
                  key={admission.id}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-5 py-4 font-medium text-[#087f83]">
                    {admission.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {admission.student}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {admission.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {admission.course}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {admission.counsellor}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} className="text-slate-400" />
                      {admission.date}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-medium text-slate-700">
                    ₹{admission.fee.toLocaleString("en-IN")}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={admission.status}
                      onChange={(e) =>
                        updateStatus(admission.id, e.target.value)
                      }
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[admission.status]}`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedAdmission(admission)}
                      title="View admission"
                      className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-[#087f83]"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAdmissions.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-slate-400"
                  >
                    No admission records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredAdmissions.length} of {admissions.length} admissions
        </div>
      </div>

      {/* Admission Details Modal */}
      {selectedAdmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedAdmission(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Admission Details
              </h2>

              <button
                onClick={() => setSelectedAdmission(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {[
                ["Admission ID", selectedAdmission.id],
                ["Student", selectedAdmission.student],
                ["Email", selectedAdmission.email],
                ["Phone", selectedAdmission.phone],
                ["Course", selectedAdmission.course],
                ["Counsellor", selectedAdmission.counsellor],
                ["Admission Date", selectedAdmission.date],
                [
                  "Fee",
                  `₹${selectedAdmission.fee.toLocaleString("en-IN")}`,
                ],
                ["Status", selectedAdmission.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="text-right font-medium text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedAdmission(null)}
              className="mt-6 w-full rounded-lg bg-[#087f83] py-2.5 font-semibold text-white hover:bg-[#06696c]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admissions;

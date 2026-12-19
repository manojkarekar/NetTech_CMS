
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  X,
  GraduationCap,
} from "lucide-react";

const initialApplications = [
  {
    id: "APP-1001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    course: "Full Stack Development",
    appliedOn: "2026-12-10",
    documents: "Complete",
    status: "Approved",
    progress: 100,
  },
  {
    id: "APP-1002",
    name: "Priya Patel",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    course: "Data Science",
    appliedOn: "2026-12-11",
    documents: "Pending",
    status: "Under Review",
    progress: 65,
  },
  {
    id: "APP-1003",
    name: "Rahul Verma",
    email: "rahul@gmail.com",
    phone: "+91 98765 67890",
    course: "Python Development",
    appliedOn: "2026-12-12",
    documents: "Complete",
    status: "Approved",
    progress: 100,
  },
  {
    id: "APP-1004",
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    phone: "+91 98765 45678",
    course: "UI/UX Design",
    appliedOn: "2026-12-13",
    documents: "Incomplete",
    status: "Rejected",
    progress: 30,
  },
  {
    id: "APP-1005",
    name: "Karan Mehta",
    email: "karan@gmail.com",
    phone: "+91 98765 98765",
    course: "Digital Marketing",
    appliedOn: "2026-12-14",
    documents: "Pending",
    status: "Pending",
    progress: 45,
  },
];

const statusStyles = {
  Approved: "bg-emerald-50 text-emerald-700",
  "Under Review": "bg-blue-50 text-blue-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-700",
};

const documentStyles = {
  Complete: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Incomplete: "bg-red-50 text-red-700",
};

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StudentApplications() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [documentFilter, setDocumentFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        application.name.toLowerCase().includes(searchText) ||
        application.id.toLowerCase().includes(searchText) ||
        application.email.toLowerCase().includes(searchText) ||
        application.course.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || application.status === statusFilter;

      const matchesDocuments =
        documentFilter === "All" ||
        application.documents === documentFilter;

      return matchesSearch && matchesStatus && matchesDocuments;
    });
  }, [applications, search, statusFilter, documentFilter]);

  const approved = applications.filter(
    (item) => item.status === "Approved"
  ).length;

  const underReview = applications.filter(
    (item) => item.status === "Under Review"
  ).length;

  const pending = applications.filter(
    (item) => item.status === "Pending"
  ).length;

  const updateStatus = (id, status) => {
    setApplications((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              progress:
                status === "Approved"
                  ? 100
                  : status === "Rejected"
                    ? 30
                    : item.progress,
            }
          : item
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "Application ID",
      "Student",
      "Email",
      "Phone",
      "Course",
      "Applied On",
      "Documents",
      "Status",
      "Progress",
    ];

    const rows = filteredApplications.map((item) => [
      item.id,
      item.name,
      item.email,
      item.phone,
      item.course,
      item.appliedOn,
      item.documents,
      item.status,
      `${item.progress}%`,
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
    link.download = "student-applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      {/* Page Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Student Applications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track student applications and verify their documents.
          </p>
        </div>

        <button
          onClick={() =>
            alert("Connect the Add Application form to your backend.")
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696c]"
        >
          <Plus size={18} />
          New Application
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={applications.length}
          description="All submitted applications"
          icon={FileText}
          color="bg-cyan-50 text-cyan-700"
        />

        <StatCard
          title="Approved"
          value={approved}
          description="Successfully approved"
          icon={CheckCircle}
          color="bg-emerald-50 text-emerald-700"
        />

        <StatCard
          title="Under Review"
          value={underReview}
          description="Currently being reviewed"
          icon={Clock}
          color="bg-blue-50 text-blue-700"
        />

        <StatCard
          title="Pending"
          value={pending}
          description="Awaiting action"
          icon={AlertCircle}
          color="bg-amber-50 text-amber-700"
        />
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Application Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage and review student applications.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search applications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#087f83] sm:w-56"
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
                <option value="Approved">Approved</option>
                <option value="Under Review">Under Review</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <select
              value={documentFilter}
              onChange={(e) => setDocumentFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#087f83]"
            >
              <option value="All">All Documents</option>
              <option value="Complete">Complete</option>
              <option value="Pending">Pending</option>
              <option value="Incomplete">Incomplete</option>
            </select>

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
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Application ID</th>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Applied On</th>
                <th className="px-5 py-4">Documents</th>
                <th className="px-5 py-4">Progress</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredApplications.map((application) => (
                <tr key={application.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-[#087f83]">
                    {application.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {application.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {application.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {application.course}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {application.appliedOn}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${documentStyles[application.documents]}`}
                    >
                      {application.documents}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#087f83]"
                          style={{ width: `${application.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">
                        {application.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={application.status}
                      onChange={(e) =>
                        updateStatus(application.id, e.target.value)
                      }
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[application.status]}`}
                    >
                      <option value="Approved">Approved</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedApplication(application)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-[#087f83]"
                      title="View details"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-slate-400"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredApplications.length} of {applications.length} applications
        </div>
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Application Details
              </h2>

              <button
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              {[
                ["Application ID", selectedApplication.id],
                ["Student Name", selectedApplication.name],
                ["Email", selectedApplication.email],
                ["Phone", selectedApplication.phone],
                ["Course", selectedApplication.course],
                ["Applied On", selectedApplication.appliedOn],
                ["Documents", selectedApplication.documents],
                ["Application Status", selectedApplication.status],
                ["Progress", `${selectedApplication.progress}%`],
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
              onClick={() => setSelectedApplication(null)}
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

export default StudentApplications;

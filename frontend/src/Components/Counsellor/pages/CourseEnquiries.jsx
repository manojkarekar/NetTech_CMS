
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Eye,
  X,
  Phone,
  Mail,
} from "lucide-react";

const initialEnquiries = [
  {
    id: "CE-1001",
    student: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    course: "Full Stack Development",
    mode: "Online",
    date: "2026-12-10",
    source: "Website",
    status: "New",
  },
  {
    id: "CE-1002",
    student: "Priya Patel",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    course: "Data Science",
    mode: "Offline",
    date: "2026-12-11",
    source: "Referral",
    status: "Contacted",
  },
  {
    id: "CE-1003",
    student: "Rahul Verma",
    email: "rahul@gmail.com",
    phone: "+91 98765 67890",
    course: "Python Development",
    mode: "Online",
    date: "2026-12-12",
    source: "Social Media",
    status: "Interested",
  },
  {
    id: "CE-1004",
    student: "Sneha Joshi",
    email: "sneha@gmail.com",
    phone: "+91 98765 45678",
    course: "UI/UX Design",
    mode: "Offline",
    date: "2026-12-13",
    source: "Website",
    status: "Converted",
  },
  {
    id: "CE-1005",
    student: "Karan Mehta",
    email: "karan@gmail.com",
    phone: "+91 98765 98765",
    course: "Digital Marketing",
    mode: "Online",
    date: "2026-12-14",
    source: "Advertisement",
    status: "New",
  },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-amber-50 text-amber-700",
  Interested: "bg-violet-50 text-violet-700",
  Converted: "bg-emerald-50 text-emerald-700",
  Closed: "bg-red-50 text-red-700",
};

function StatCard({ title, value, description, icon: Icon, color }) {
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

function CourseEnquiries() {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(query) ||
        item.course.toLowerCase().includes(query) ||
        item.id.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  const updateStatus = (id, status) => {
    setEnquiries((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const exportCSV = () => {
    const headers = [
      "Enquiry ID",
      "Student",
      "Email",
      "Phone",
      "Course",
      "Mode",
      "Date",
      "Source",
      "Status",
    ];

    const rows = filteredEnquiries.map((item) => [
      item.id,
      item.student,
      item.email,
      item.phone,
      item.course,
      item.mode,
      item.date,
      item.source,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "course-enquiries.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const newCount = enquiries.filter((item) => item.status === "New").length;
  const contactedCount = enquiries.filter(
    (item) => item.status === "Contacted"
  ).length;
  const convertedCount = enquiries.filter(
    (item) => item.status === "Converted"
  ).length;

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Course Enquiries
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage student enquiries about available courses.
          </p>
        </div>

        <button
          onClick={() => alert("Connect the Add Enquiry form to your backend.")}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696c]"
        >
          <Plus size={18} />
          Add Enquiry
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Enquiries"
          value={enquiries.length}
          description="All course enquiries"
          icon={BookOpen}
          color="bg-cyan-50 text-cyan-700"
        />
        <StatCard
          title="New Enquiries"
          value={newCount}
          description="Recently received"
          icon={Clock}
          color="bg-blue-50 text-blue-700"
        />
        <StatCard
          title="Contacted"
          value={contactedCount}
          description="Students contacted"
          icon={Users}
          color="bg-amber-50 text-amber-700"
        />
        <StatCard
          title="Converted"
          value={convertedCount}
          description="Converted to admissions"
          icon={CheckCircle}
          color="bg-emerald-50 text-emerald-700"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Course Enquiry Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track enquiries and follow up with interested students.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search enquiries..."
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
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Converted">Converted</option>
                <option value="Closed">Closed</option>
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
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Enquiry ID</th>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Mode</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Source</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredEnquiries.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-[#087f83]">
                    {item.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {item.student}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.email}</p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">{item.course}</td>
                  <td className="px-5 py-4 text-slate-600">{item.mode}</td>
                  <td className="px-5 py-4 text-slate-600">{item.date}</td>
                  <td className="px-5 py-4 text-slate-600">{item.source}</td>

                  <td className="px-5 py-4">
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[item.status]}`}
                    >
                      {Object.keys(statusStyles).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelectedEnquiry(item)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-[#087f83]"
                      title="View details"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEnquiries.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center text-slate-400">
                    No course enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredEnquiries.length} of {enquiries.length} enquiries
        </div>
      </div>

      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedEnquiry(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Enquiry Details
              </h2>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              <p className="font-semibold text-[#087f83]">
                {selectedEnquiry.id}
              </p>
              <p className="font-semibold text-slate-800">
                {selectedEnquiry.student}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-600">
                <Mail size={16} /> {selectedEnquiry.email}
              </p>
              <p className="flex items-center gap-2 text-sm text-slate-600">
                <Phone size={16} /> {selectedEnquiry.phone}
              </p>
              <p className="text-sm text-slate-600">
                Course: {selectedEnquiry.course}
              </p>
              <p className="text-sm text-slate-600">
                Mode: {selectedEnquiry.mode}
              </p>
              <p className="text-sm text-slate-600">
                Enquiry source: {selectedEnquiry.source}
              </p>
              <p className="text-sm text-slate-600">
                Enquiry date: {selectedEnquiry.date}
              </p>
              <p className="text-sm text-slate-600">
                Status: {selectedEnquiry.status}
              </p>
            </div>

            <button
              onClick={() => setSelectedEnquiry(null)}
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

export default CourseEnquiries;

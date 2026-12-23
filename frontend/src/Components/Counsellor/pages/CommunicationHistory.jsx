
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  MessageCircle,
  CalendarDays,
  Clock,
  Eye,
  X,
} from "lucide-react";

const initialCommunications = [
  {
    id: 1,
    student: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    type: "Call",
    subject: "Course Discussion",
    description: "Discussed Full Stack Development course details and fees.",
    date: "2026-12-18",
    time: "10:30 AM",
    status: "Completed",
    duration: "12 minutes",
  },
  {
    id: 2,
    student: "Priya Patel",
    email: "priya@gmail.com",
    phone: "+91 98765 12345",
    type: "Email",
    subject: "Course Brochure",
    description: "Sent Data Science course brochure and curriculum.",
    date: "2026-12-18",
    time: "11:15 AM",
    status: "Sent",
    duration: "-",
  },
  {
    id: 3,
    student: "Rahul Verma",
    email: "rahul@gmail.com",
    phone: "+91 98765 67890",
    type: "WhatsApp",
    subject: "Follow-up Message",
    description: "Shared admission process and payment information.",
    date: "2026-12-17",
    time: "02:30 PM",
    status: "Delivered",
    duration: "-",
  },
  {
    id: 4,
    student: "Sneha Joshi",
    email: "sneha@gmail.com",
    phone: "+91 98765 45678",
    type: "Call",
    subject: "Admission Follow-up",
    description: "Student requested additional time to decide.",
    date: "2026-12-17",
    time: "04:00 PM",
    status: "Completed",
    duration: "8 minutes",
  },
  {
    id: 5,
    student: "Karan Mehta",
    email: "karan@gmail.com",
    phone: "+91 98765 98765",
    type: "Email",
    subject: "Fee Structure",
    description: "Sent fee structure and available payment options.",
    date: "2026-12-16",
    time: "01:00 PM",
    status: "Failed",
    duration: "-",
  },
];

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700",
  Sent: "bg-blue-50 text-blue-700",
  Delivered: "bg-cyan-50 text-cyan-700",
  Failed: "bg-red-50 text-red-700",
};

const typeStyles = {
  Call: "bg-blue-50 text-blue-700",
  Email: "bg-violet-50 text-violet-700",
  WhatsApp: "bg-emerald-50 text-emerald-700",
};

function CommunicationHistory() {
  const [communications, setCommunications] = useState(initialCommunications);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCommunication, setSelectedCommunication] = useState(null);

  const filteredCommunications = useMemo(() => {
    return communications.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.student.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      const matchesType = typeFilter === "All" || item.type === typeFilter;
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [communications, search, typeFilter, statusFilter]);

  const callCount = communications.filter(
    (item) => item.type === "Call"
  ).length;

  const emailCount = communications.filter(
    (item) => item.type === "Email"
  ).length;

  const whatsappCount = communications.filter(
    (item) => item.type === "WhatsApp"
  ).length;

  const exportCSV = () => {
    const headers = [
      "Student",
      "Type",
      "Subject",
      "Description",
      "Date",
      "Time",
      "Status",
      "Duration",
    ];

    const rows = filteredCommunications.map((item) => [
      item.student,
      item.type,
      item.subject,
      item.description,
      item.date,
      item.time,
      item.status,
      item.duration,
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
    link.download = "communication-history.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const getTypeIcon = (type) => {
    if (type === "Call") return Phone;
    if (type === "Email") return Mail;
    return MessageCircle;
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Communication History
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View your communication activities and interactions with students.
        </p>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Communications",
            value: communications.length,
            icon: MessageCircle,
            color: "bg-cyan-50 text-cyan-700",
          },
          {
            title: "Calls",
            value: callCount,
            icon: Phone,
            color: "bg-blue-50 text-blue-700",
          },
          {
            title: "Emails",
            value: emailCount,
            icon: Mail,
            color: "bg-violet-50 text-violet-700",
          },
          {
            title: "WhatsApp",
            value: whatsappCount,
            icon: MessageCircle,
            color: "bg-emerald-50 text-emerald-700",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-800">
                    {item.value}
                  </h3>
                </div>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Communication Records */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Communication Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Complete history of student interactions.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search communication..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#087f83] sm:w-56"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none sm:w-36"
              >
                <option value="All">All Types</option>
                <option value="Call">Calls</option>
                <option value="Email">Emails</option>
                <option value="WhatsApp">WhatsApp</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Status</option>
              <option value="Completed">Completed</option>
              <option value="Sent">Sent</option>
              <option value="Delivered">Delivered</option>
              <option value="Failed">Failed</option>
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
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Subject</th>
                <th className="px-5 py-4">Date & Time</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCommunications.map((item) => {
                const Icon = getTypeIcon(item.type);

                return (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {item.student}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.email}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${typeStyles[item.type]}`}
                      >
                        <Icon size={14} />
                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.subject}
                    </td>

                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-slate-700">
                        <CalendarDays size={14} className="text-slate-400" />
                        {item.date}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                        <Clock size={13} />
                        {item.time}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.duration}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelectedCommunication(item)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-[#087f83]"
                        title="View details"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredCommunications.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center text-slate-400">
                    No communication records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredCommunications.length} of {communications.length} records
        </div>
      </div>

      {/* Details Modal */}
      {selectedCommunication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedCommunication(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Communication Details
              </h2>

              <button
                onClick={() => setSelectedCommunication(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              {[
                ["Student", selectedCommunication.student],
                ["Email", selectedCommunication.email],
                ["Phone", selectedCommunication.phone],
                ["Type", selectedCommunication.type],
                ["Subject", selectedCommunication.subject],
                ["Description", selectedCommunication.description],
                ["Date", selectedCommunication.date],
                ["Time", selectedCommunication.time],
                ["Duration", selectedCommunication.duration],
                ["Status", selectedCommunication.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-slate-100 pb-3 text-sm"
                >
                  <span className="text-slate-500">{label}</span>
                  <span className="max-w-[65%] text-right font-medium text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedCommunication(null)}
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

export default CommunicationHistory;
  
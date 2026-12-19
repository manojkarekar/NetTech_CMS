
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Download,
  Eye,
  Phone,
  Mail,
  MoreHorizontal,
  Users,
  UserPlus,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const leadsData = [
  { id: "LD001", name: "Aarav Sharma", email: "aarav@gmail.com", phone: "9876543210", course: "Full Stack Development", source: "Website", date: "18 Dec 2026", status: "New" },
  { id: "LD002", name: "Priya Patel", email: "priya@gmail.com", phone: "9876543211", course: "Data Science", source: "Referral", date: "17 Dec 2026", status: "Contacted" },
  { id: "LD003", name: "Rahul Verma", email: "rahul@gmail.com", phone: "9876543212", course: "Python Development", source: "Social Media", date: "16 Dec 2026", status: "Interested" },
  { id: "LD004", name: "Sneha Gupta", email: "sneha@gmail.com", phone: "9876543213", course: "UI/UX Design", source: "Walk-in", date: "15 Dec 2026", status: "Follow-up" },
  { id: "LD005", name: "Aditya Joshi", email: "aditya@gmail.com", phone: "9876543214", course: "Digital Marketing", source: "Website", date: "14 Dec 2026", status: "Converted" },
  { id: "LD006", name: "Neha Singh", email: "neha@gmail.com", phone: "9876543215", course: "Data Analytics", source: "Referral", date: "13 Dec 2026", status: "New" },
  { id: "LD007", name: "Karan Mehta", email: "karan@gmail.com", phone: "9876543216", course: "Java Development", source: "Social Media", date: "12 Dec 2026", status: "Contacted" },
  { id: "LD008", name: "Ananya Rao", email: "ananya@gmail.com", phone: "9876543217", course: "Full Stack Development", source: "Website", date: "11 Dec 2026", status: "Interested" },
  { id: "LD009", name: "Rohan Shah", email: "rohan@gmail.com", phone: "9876543218", course: "Python Development", source: "Walk-in", date: "10 Dec 2026", status: "Follow-up" },
  { id: "LD010", name: "Meera Kulkarni", email: "meera@gmail.com", phone: "9876543219", course: "Data Science", source: "Referral", date: "09 Dec 2026", status: "Converted" },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-purple-50 text-purple-700",
  Interested: "bg-teal-50 text-teal-700",
  "Follow-up": "bg-orange-50 text-orange-700",
  Converted: "bg-green-50 text-green-700",
};

const MyLeads = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [leads, setLeads] = useState(leadsData);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase()) ||
        lead.phone.includes(search) ||
        lead.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || lead.status === statusFilter;

      const matchesCourse =
        courseFilter === "All" || lead.course === courseFilter;

      return matchesSearch && matchesStatus && matchesCourse;
    });
  }, [leads, search, statusFilter, courseFilter]);

  const itemsPerPage = 6;
  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedLeads = filteredLeads.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const updateStatus = (id, status) => {
    setLeads((previous) =>
      previous.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  };

  const stats = [
    { title: "Total Leads", value: leads.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "New Leads", value: leads.filter((lead) => lead.status === "New").length, icon: UserPlus, color: "bg-purple-50 text-purple-600" },
    { title: "Follow-ups", value: leads.filter((lead) => lead.status === "Follow-up").length, icon: Clock, color: "bg-orange-50 text-orange-600" },
    { title: "Converted", value: leads.filter((lead) => lead.status === "Converted").length, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
  ];

  const exportCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Course", "Source", "Date", "Status"];
    const rows = filteredLeads.map((lead) =>
      [lead.id, lead.name, lead.email, lead.phone, lead.course, lead.source, lead.date, lead.status]
    );
    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">My Leads</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage and track all leads assigned to you.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Download size={17} />
              Export
            </button>

            <button className="flex items-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]">
              <Plus size={17} />
              Add New Lead
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-800">{stat.value}</h2>
                  </div>
                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Leads Table */}
        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-bold text-slate-800">Assigned Leads</h2>
                <p className="mt-1 text-sm text-slate-500">
                  View and manage your assigned student leads.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search name, phone, email..."
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-teal-500 sm:w-64"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Filter size={17} className="text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500"
                  >
                    <option value="All">All Status</option>
                    {Object.keys(statusStyles).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <select
                  value={courseFilter}
                  onChange={(e) => {
                    setCourseFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500"
                >
                  <option value="All">All Courses</option>
                  {[...new Set(leadsData.map((lead) => lead.course))].map((course) => (
                    <option key={course} value={course}>{course}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-4">Lead Details</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Course</th>
                  <th className="px-5 py-4">Source</th>
                  <th className="px-5 py-4">Assigned Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {displayedLeads.map((lead) => (
                  <tr key={lead.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700">
                          {lead.name.split(" ").map((part) => part[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{lead.name}</p>
                          <p className="mt-1 text-xs text-slate-400">{lead.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-xs text-slate-600">
                        <Phone size={13} /> {lead.phone}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                        <Mail size={13} /> {lead.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">{lead.course}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{lead.source}</td>
                    <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500">{lead.date}</td>

                    <td className="px-5 py-4">
                      <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[lead.status]}`}>
                        {lead.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          title="View details"
                          className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-600"
                        >
                          <Eye size={17} />
                        </button>
                        <button
                          title="Call lead"
                          onClick={() => window.location.href = `tel:${lead.phone}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Phone size={16} />
                        </button>
                        <button title="More options" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {displayedLeads.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center text-sm text-slate-400">
                      No leads found. Try changing your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">
              Showing {filteredLeads.length === 0 ? 0 : startIndex + 1} to{" "}
              {Math.min(startIndex + itemsPerPage, filteredLeads.length)} of{" "}
              {filteredLeads.length} leads
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="px-2 text-sm text-slate-600">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Lead Details Modal */}
        {selectedLead && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            onClick={() => setSelectedLead(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Lead Details</h2>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-lg font-bold text-teal-700">
                  {selectedLead.name.split(" ").map((part) => part[0]).join("")}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{selectedLead.name}</h3>
                  <p className="text-sm text-slate-400">{selectedLead.id}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  ["Email", selectedLead.email],
                  ["Phone", selectedLead.phone],
                  ["Course", selectedLead.course],
                  ["Source", selectedLead.source],
                  ["Assigned Date", selectedLead.date],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="text-right text-sm font-medium text-slate-700">{value}</span>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-400">Update Status</span>
                  <select
                    value={selectedLead.status}
                    onChange={(e) => {
                      updateStatus(selectedLead.id, e.target.value);
                      setSelectedLead({ ...selectedLead, status: e.target.value });
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  >
                    {Object.keys(statusStyles).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedLead(null)}
                  className="rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyLeads;

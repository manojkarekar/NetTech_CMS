
import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  Phone,
  Mail,
  Users,
  UserPlus,
  Clock,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const initialEnquiries = [
  { id: "ENQ001", name: "Aarav Sharma", phone: "9876543210", email: "aarav@gmail.com", course: "Full Stack Development", source: "Website", date: "18 Dec 2026", status: "New" },
  { id: "ENQ002", name: "Priya Patel", phone: "9876543211", email: "priya@gmail.com", course: "Data Science", source: "Referral", date: "17 Dec 2026", status: "Contacted" },
  { id: "ENQ003", name: "Rahul Verma", phone: "9876543212", email: "rahul@gmail.com", course: "Python Development", source: "Social Media", date: "16 Dec 2026", status: "Interested" },
  { id: "ENQ004", name: "Sneha Gupta", phone: "9876543213", email: "sneha@gmail.com", course: "UI/UX Design", source: "Walk-in", date: "15 Dec 2026", status: "Follow-up" },
  { id: "ENQ005", name: "Aditya Joshi", phone: "9876543214", email: "aditya@gmail.com", course: "Digital Marketing", source: "Website", date: "14 Dec 2026", status: "Converted" },
  { id: "ENQ006", name: "Neha Singh", phone: "9876543215", email: "neha@gmail.com", course: "Data Analytics", source: "Referral", date: "13 Dec 2026", status: "New" },
  { id: "ENQ007", name: "Karan Mehta", phone: "9876543216", email: "karan@gmail.com", course: "Java Development", source: "Social Media", date: "12 Dec 2026", status: "Contacted" },
  { id: "ENQ008", name: "Ananya Rao", phone: "9876543217", email: "ananya@gmail.com", course: "Full Stack Development", source: "Website", date: "11 Dec 2026", status: "Interested" },
];

const statuses = ["New", "Contacted", "Interested", "Follow-up", "Converted", "Not Interested"];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-purple-50 text-purple-700",
  Interested: "bg-teal-50 text-teal-700",
  "Follow-up": "bg-orange-50 text-orange-700",
  Converted: "bg-green-50 text-green-700",
  "Not Interested": "bg-red-50 text-red-600",
};

const AllEnquiries = () => {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [source, setSource] = useState("All");
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => enquiries.filter((item) => {
    const query = search.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.email.toLowerCase().includes(query) ||
      item.phone.includes(search) ||
      item.id.toLowerCase().includes(query);

    return matchesSearch &&
      (status === "All" || item.status === status) &&
      (source === "All" || item.source === source);
  }), [enquiries, search, status, source]);

  const perPage = 6;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const exportCSV = () => {
    const rows = [
      ["ID", "Name", "Phone", "Email", "Course", "Source", "Date", "Status"],
      ...filtered.map((item) => [item.id, item.name, item.phone, item.email, item.course, item.source, item.date, item.status]),
    ];

    const csv = rows.map((row) => row.map((value) => `"${value}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "all-enquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const updateStatus = (id, value) => {
    setEnquiries((previous) =>
      previous.map((item) => item.id === id ? { ...item, status: value } : item)
    );
  };

  const statCards = [
    { label: "Total Enquiries", value: enquiries.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "New Enquiries", value: enquiries.filter((item) => item.status === "New").length, icon: UserPlus, color: "bg-purple-50 text-purple-600" },
    { label: "Follow-ups", value: enquiries.filter((item) => item.status === "Follow-up").length, icon: Clock, color: "bg-orange-50 text-orange-600" },
    { label: "Converted", value: enquiries.filter((item) => item.status === "Converted").length, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">All Enquiries</h1>
            <p className="mt-1 text-sm text-slate-500">View and manage every student enquiry assigned to you.</p>
          </div>
          <button onClick={exportCSV} className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Download size={17} /> Export Enquiries
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{card.label}</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-800">{card.value}</h2>
                  </div>
                  <div className={`rounded-xl p-3 ${card.color}`}><Icon size={22} /></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
            <div>
              <h2 className="font-bold text-slate-800">Enquiry Register</h2>
              <p className="mt-1 text-sm text-slate-500">Search, filter and review student enquiries.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <div className="relative">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search enquiries..." className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500 sm:w-60" />
              </div>

              <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500">
                <option value="All">All Statuses</option>
                {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>

              <select value={source} onChange={(e) => { setSource(e.target.value); setPage(1); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500">
                <option value="All">All Sources</option>
                {["Website", "Referral", "Social Media", "Walk-in"].map((item) => <option key={item} value={item}>{item}</option>)}
              </select>

              <span className="flex items-center gap-2 text-sm text-slate-400"><Filter size={16} /> Filters</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-4">Enquiry</th>
                  <th className="px-5 py-4">Contact Details</th>
                  <th className="px-5 py-4">Interested Course</th>
                  <th className="px-5 py-4">Source</th>
                  <th className="px-5 py-4">Received Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.id}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-xs text-slate-600"><Phone size={13} />{item.phone}</p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-slate-400"><Mail size={13} />{item.email}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{item.course}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{item.source}</td>
                    <td className="px-5 py-4 whitespace-nowrap text-sm text-slate-500">{item.date}</td>
                    <td className="px-5 py-4">
                      <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}>{item.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setSelected(item)} title="View enquiry" className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-600"><Eye size={17} /></button>
                        <button onClick={() => window.location.href = `tel:${item.phone}`} title="Call" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"><Phone size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && <tr><td colSpan="7" className="px-5 py-12 text-center text-sm text-slate-400">No enquiries found.</td></tr>}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">Showing {filtered.length ? (page - 1) * perPage + 1 : 0} to {Math.min(page * perPage, filtered.length)} of {filtered.length} enquiries</p>
            <div className="flex items-center gap-3">
              <button disabled={page === 1} onClick={() => setPage(page - 1)} className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:opacity-40"><ChevronLeft size={17} /></button>
              <span className="text-sm text-slate-600">Page {page} of {pages}</span>
              <button disabled={page >= pages} onClick={() => setPage(page + 1)} className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:opacity-40"><ChevronRight size={17} /></button>
            </div>
          </div>
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setSelected(null)}>
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Enquiry Details</h2>
                <button onClick={() => setSelected(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
              </div>
              <div className="mt-5 space-y-4">
                {[["Enquiry ID", selected.id], ["Student Name", selected.name], ["Phone", selected.phone], ["Email", selected.email], ["Course", selected.course], ["Source", selected.source], ["Received Date", selected.date]].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="text-right text-sm font-medium text-slate-700">{value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-400">Update Status</span>
                  <select value={selected.status} onChange={(e) => { updateStatus(selected.id, e.target.value); setSelected({ ...selected, status: e.target.value }); }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500">
                    {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={() => setSelected(null)} className="rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllEnquiries;

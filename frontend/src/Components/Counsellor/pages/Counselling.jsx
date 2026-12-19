
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  Video,
  MapPin,
  Phone,
  Eye,
  X,
  FileText,
  Filter,
} from "lucide-react";

const initialSessions = [
  { id: "CS001", student: "Aarav Sharma", course: "Full Stack Development", date: "18 Dec 2026", time: "10:00 AM", type: "In Person", counsellor: "Vikram Desai", status: "Scheduled", notes: "Initial career counselling session." },
  { id: "CS002", student: "Priya Patel", course: "Data Science", date: "18 Dec 2026", time: "11:30 AM", type: "Online", counsellor: "Vikram Desai", status: "Scheduled", notes: "Discuss course structure and fees." },
  { id: "CS003", student: "Rahul Verma", course: "Python Development", date: "17 Dec 2026", time: "02:00 PM", type: "Phone", counsellor: "Vikram Desai", status: "Completed", notes: "Student interested in weekend batch." },
  { id: "CS004", student: "Sneha Gupta", course: "UI/UX Design", date: "19 Dec 2026", time: "12:00 PM", type: "In Person", counsellor: "Vikram Desai", status: "Scheduled", notes: "Portfolio and career discussion." },
  { id: "CS005", student: "Neha Singh", course: "Data Analytics", date: "16 Dec 2026", time: "03:30 PM", type: "Online", counsellor: "Vikram Desai", status: "Cancelled", notes: "Student requested rescheduling." },
  { id: "CS006", student: "Aditya Joshi", course: "Digital Marketing", date: "20 Dec 2026", time: "11:00 AM", type: "Phone", counsellor: "Vikram Desai", status: "Scheduled", notes: "Admission guidance." },
];

const statusStyles = {
  Scheduled: "bg-blue-50 text-blue-700",
  Completed: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-600",
};

const Counselling = () => {
  const [sessions, setSessions] = useState(initialSessions);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    student: "",
    course: "",
    date: "",
    time: "",
    type: "In Person",
    notes: "",
  });

  const filtered = useMemo(() => sessions.filter((session) => {
    const query = search.toLowerCase();

    return (
      (session.student.toLowerCase().includes(query) ||
        session.course.toLowerCase().includes(query) ||
        session.id.toLowerCase().includes(query)) &&
      (filter === "All" || session.status === filter)
    );
  }), [sessions, search, filter]);

  const stats = [
    { title: "Total Sessions", value: sessions.length, icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "Scheduled", value: sessions.filter((item) => item.status === "Scheduled").length, icon: CalendarDays, color: "bg-purple-50 text-purple-600" },
    { title: "Completed", value: sessions.filter((item) => item.status === "Completed").length, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
    { title: "Cancelled", value: sessions.filter((item) => item.status === "Cancelled").length, icon: Clock, color: "bg-red-50 text-red-600" },
  ];

  const addSession = (e) => {
    e.preventDefault();

    const newSession = {
      ...form,
      id: `CS${String(Date.now()).slice(-5)}`,
      counsellor: "Vikram Desai",
      status: "Scheduled",
      date: new Date(form.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    setSessions((previous) => [newSession, ...previous]);
    setShowModal(false);
    setForm({ student: "", course: "", date: "", time: "", type: "In Person", notes: "" });
  };

  const updateStatus = (id, status) => {
    setSessions((previous) => previous.map((item) =>
      item.id === id ? { ...item, status } : item
    ));
  };

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Counselling Sessions</h1>
            <p className="mt-1 text-sm text-slate-500">Schedule and manage student counselling sessions.</p>
          </div>

          <button onClick={() => setShowModal(true)} className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]">
            <Plus size={18} /> Schedule Session
          </button>
        </div>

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
                  <div className={`rounded-xl p-3 ${stat.color}`}><Icon size={22} /></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-800">Counselling Overview</h2>
                <p className="mt-1 text-sm text-slate-500">Your upcoming counselling sessions</p>
              </div>
              <CalendarDays className="text-teal-600" size={22} />
            </div>

            <div className="mt-5 space-y-4">
              {sessions.filter((item) => item.status === "Scheduled").slice(0, 4).map((session) => (
                <div key={session.id} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-teal-50 p-3 text-teal-600"><Users size={21} /></div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700">{session.student}</h3>
                      <p className="mt-1 text-xs text-slate-400">{session.course}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><CalendarDays size={14} />{session.date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} />{session.time}</span>
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700">{session.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-800">Session Types</h2>
            <p className="mt-1 text-sm text-slate-500">Available counselling methods</p>

            <div className="mt-6 space-y-5">
              {[
                { name: "In Person", icon: MapPin, count: sessions.filter((item) => item.type === "In Person").length, color: "bg-teal-50 text-teal-600" },
                { name: "Online", icon: Video, count: sessions.filter((item) => item.type === "Online").length, color: "bg-blue-50 text-blue-600" },
                { name: "Phone", icon: Phone, count: sessions.filter((item) => item.type === "Phone").length, color: "bg-purple-50 text-purple-600" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg p-2.5 ${item.color}`}><Icon size={19} /></div>
                      <span className="text-sm font-medium text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-lg font-bold text-slate-800">{item.count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-800">All Counselling Sessions</h2>
              <p className="mt-1 text-sm text-slate-500">Review and update your session records.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search sessions..." className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500 sm:w-56" />
              </div>
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500">
                <option value="All">All Status</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-4">Session ID</th>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Course</th>
                  <th className="px-5 py-4">Date & Time</th>
                  <th className="px-5 py-4">Session Type</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((session) => (
                  <tr key={session.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 text-xs font-semibold text-teal-700">{session.id}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-700">{session.student}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{session.course}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{session.date}</p>
                      <p className="mt-1 text-xs text-slate-400">{session.time}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">{session.type}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[session.status]}`}>{session.status}</span></td>
                    <td className="px-5 py-4">
                      <button onClick={() => setSelected(session)} className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-600"><Eye size={17} /></button>
                      {session.status === "Scheduled" && (
                        <button onClick={() => updateStatus(session.id, "Completed")} title="Mark completed" className="ml-1 rounded-lg p-2 text-green-600 hover:bg-green-50"><CheckCircle2 size={17} /></button>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && <tr><td colSpan="7" className="px-5 py-12 text-center text-sm text-slate-400">No counselling sessions found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setSelected(null)}>
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Session Details</h2>
                <button onClick={() => setSelected(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
              </div>
              <div className="mt-5 space-y-4">
                {[["Session ID", selected.id], ["Student", selected.student], ["Course", selected.course], ["Date", selected.date], ["Time", selected.time], ["Type", selected.type], ["Counsellor", selected.counsellor], ["Notes", selected.notes]].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="max-w-[65%] text-right text-sm font-medium text-slate-700">{value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-400">Status</span>
                  <select value={selected.status} onChange={(e) => { updateStatus(selected.id, e.target.value); setSelected({ ...selected, status: e.target.value }); }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <option>Scheduled</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="mt-6 w-full rounded-lg bg-[#087f83] py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]">Close</button>
            </div>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={() => setShowModal(false)}>
            <form onSubmit={addSession} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">Schedule Counselling</h2>
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Student Name</label>
                  <input required value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} placeholder="Student name" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Course</label>
                  <input required value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} placeholder="Course name" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Date</label>
                  <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Time</label>
                  <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Session Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500">
                    <option>In Person</option>
                    <option>Online</option>
                    <option>Phone</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">Counselling Notes</label>
                  <textarea rows="3" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Enter session notes" className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500" />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button>
                <button type="submit" className="rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]">Save Session</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Counselling;

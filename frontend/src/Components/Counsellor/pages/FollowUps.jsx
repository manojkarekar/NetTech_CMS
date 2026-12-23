
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Phone,
  Mail,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  X,
  Filter,
  ChevronRight,
  MessageSquare,
} from "lucide-react";

const initialFollowUps = [
  { id: 1, name: "Priya Patel", phone: "9876543211", course: "Data Science", date: "18 Dec 2026", time: "10:30 AM", type: "Phone Call", status: "Pending", priority: "High", note: "Discuss course fees" },
  { id: 2, name: "Rahul Verma", phone: "9876543212", course: "Python Development", date: "18 Dec 2026", time: "11:45 AM", type: "Meeting", status: "Pending", priority: "Medium", note: "Course counselling" },
  { id: 3, name: "Sneha Gupta", phone: "9876543213", course: "UI/UX Design", date: "18 Dec 2026", time: "02:00 PM", type: "Phone Call", status: "Pending", priority: "High", note: "Admission confirmation" },
  { id: 4, name: "Aarav Sharma", phone: "9876543210", course: "Full Stack Development", date: "18 Dec 2026", time: "04:15 PM", type: "Meeting", status: "Pending", priority: "Low", note: "Discuss batch timings" },
  { id: 5, name: "Neha Singh", phone: "9876543215", course: "Data Analytics", date: "17 Dec 2026", time: "12:00 PM", type: "Phone Call", status: "Overdue", priority: "High", note: "Fee payment reminder" },
  { id: 6, name: "Karan Mehta", phone: "9876543216", course: "Java Development", date: "19 Dec 2026", time: "11:00 AM", type: "Email", status: "Pending", priority: "Medium", note: "Send course brochure" },
  { id: 7, name: "Ananya Rao", phone: "9876543217", course: "Full Stack Development", date: "20 Dec 2026", time: "03:30 PM", type: "Meeting", status: "Completed", priority: "Low", note: "Course discussion completed" },
  { id: 8, name: "Rohan Shah", phone: "9876543218", course: "Python Development", date: "16 Dec 2026", time: "02:30 PM", type: "Phone Call", status: "Overdue", priority: "High", note: "Follow up on enquiry" },
];

const statusStyles = {
  Pending: "bg-blue-50 text-blue-700",
  Overdue: "bg-red-50 text-red-600",
  Completed: "bg-green-50 text-green-700",
};

const priorityStyles = {
  High: "text-red-600 bg-red-50",
  Medium: "text-orange-600 bg-orange-50",
  Low: "text-green-600 bg-green-50",
};

const FollowUps = () => {
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    course: "",
    date: "",
    time: "",
    type: "Phone Call",
    priority: "Medium",
    note: "",
  });

  const filtered = useMemo(() => {
    return followUps.filter((item) => {
      const query = search.toLowerCase();

      return (
        (item.name.toLowerCase().includes(query) ||
          item.course.toLowerCase().includes(query) ||
          item.phone.includes(search)) &&
        (statusFilter === "All" || item.status === statusFilter) &&
        (typeFilter === "All" || item.type === typeFilter)
      );
    });
  }, [followUps, search, statusFilter, typeFilter]);

  const stats = [
    {
      title: "Total Follow-ups",
      value: followUps.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending",
      value: followUps.filter((item) => item.status === "Pending").length,
      icon: Clock,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Overdue",
      value: followUps.filter((item) => item.status === "Overdue").length,
      icon: AlertCircle,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Completed",
      value: followUps.filter((item) => item.status === "Completed").length,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  const updateStatus = (id, status) => {
    setFollowUps((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const addFollowUp = (e) => {
    e.preventDefault();

    const newFollowUp = {
      ...form,
      id: Date.now(),
      status: "Pending",
    };

    setFollowUps((previous) => [newFollowUp, ...previous]);

    setForm({
      name: "",
      phone: "",
      course: "",
      date: "",
      time: "",
      type: "Phone Call",
      priority: "Medium",
      note: "",
    });

    setShowModal(false);
  };

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Follow-ups</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your scheduled calls, meetings and student follow-ups.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#087f83] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]"
          >
            <Plus size={18} />
            Add Follow-up
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.title}</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-800">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Today's Schedule */}
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-800">Today's Schedule</h2>
              <p className="mt-1 text-sm text-slate-500">
                Your planned student interactions
              </p>
            </div>

            <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
              18 December 2026
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {followUps
              .filter((item) => item.date === "18 Dec 2026")
              .map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-semibold text-teal-700">
                      <Clock size={14} />
                      {item.time}
                    </span>

                    {item.type === "Meeting" ? (
                      <CalendarDays size={17} className="text-purple-500" />
                    ) : (
                      <Phone size={17} className="text-blue-500" />
                    )}
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-slate-800">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">{item.course}</p>

                  <p className="mt-3 text-xs text-slate-400">{item.type}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Follow-up List */}
        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Follow-up Activities
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track pending, overdue and completed follow-ups.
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
                  placeholder="Search student..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500 sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
                <option value="Completed">Completed</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-teal-500"
              >
                <option value="All">All Types</option>
                <option value="Phone Call">Phone Call</option>
                <option value="Meeting">Meeting</option>
                <option value="Email">Email</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Course</th>
                  <th className="px-5 py-4">Date & Time</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.phone}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.course}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{item.date}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.time}</p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.type}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}
                      >
                        {item.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          title="View details"
                          onClick={() => setSelected(item)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-teal-50 hover:text-teal-600"
                        >
                          <MessageSquare size={17} />
                        </button>

                        <button
                          title="Call student"
                          onClick={() =>
                            (window.location.href = `tel:${item.phone}`)
                          }
                          className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Phone size={16} />
                        </button>

                        {item.status !== "Completed" && (
                          <button
                            title="Mark completed"
                            onClick={() => updateStatus(item.id, "Completed")}
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <CheckCircle2 size={17} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-slate-400"
                    >
                      No follow-ups found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
            Showing {filtered.length} follow-up activities
          </div>
        </div>

        {/* Details Modal */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">
                  Follow-up Details
                </h2>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  ["Student", selected.name],
                  ["Phone", selected.phone],
                  ["Course", selected.course],
                  ["Date", selected.date],
                  ["Time", selected.time],
                  ["Type", selected.type],
                  ["Priority", selected.priority],
                  ["Notes", selected.note],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-4 border-b border-slate-100 pb-3"
                  >
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="text-right text-sm font-medium text-slate-700">
                      {value}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-slate-400">Status</span>
                  <select
                    value={selected.status}
                    onChange={(e) => {
                      updateStatus(selected.id, e.target.value);
                      setSelected({ ...selected, status: e.target.value });
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
                  >
                    <option>Pending</option>
                    <option>Overdue</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Follow-up Modal */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            onClick={() => setShowModal(false)}
          >
            <form
              onSubmit={addFollowUp}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-800">
                  Add New Follow-up
                </h2>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Student Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter student name"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Phone Number
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Course
                  </label>
                  <input
                    required
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    placeholder="Enter course"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Follow-up Date
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Follow-up Time
                  </label>
                  <input
                    required
                    type="time"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Follow-up Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  >
                    <option>Phone Call</option>
                    <option>Meeting</option>
                    <option>Email</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Notes
                  </label>
                  <textarea
                    rows="3"
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Enter follow-up notes"
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#087f83] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06696d]"
                >
                  Save Follow-up
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default FollowUps;

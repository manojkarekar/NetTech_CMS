
import { useMemo, useState } from "react";
import {
  Bell,
  CheckCheck,
  Search,
  Users,
  GraduationCap,
  CreditCard,
  Building2,
  ShieldAlert,
  CalendarDays,
//   MessageSquare,
//   MoreHorizontal,
  ArrowUpRight,
  Trash2,
//   Mail,
  SlidersHorizontal,
  Clock,
  X,
} from "lucide-react";

const initialData = [
  {
    id: 1,
    title: "New student admission received",
    description: "A new admission application has been submitted for the Andheri branch.",
    category: "Admissions",
    time: "5 minutes ago",
    date: "Today",
    unread: true,
    priority: "High",
    icon: GraduationCap,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 2,
    title: "New employee added",
    description: "Rahul Sharma has been added as a Branch Manager.",
    category: "Employees",
    time: "25 minutes ago",
    date: "Today",
    unread: true,
    priority: "Normal",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
  {
    id: 3,
    title: "Fee payment received",
    description: "Payment of ₹25,000 has been received from a student.",
    category: "Finance",
    time: "1 hour ago",
    date: "Today",
    unread: true,
    priority: "Normal",
    icon: CreditCard,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    id: 4,
    title: "Branch performance report",
    description: "The monthly performance report for the Pune branch is ready.",
    category: "Reports",
    time: "3 hours ago",
    date: "Today",
    unread: false,
    priority: "Normal",
    icon: Building2,
    color: "bg-orange-50 text-orange-600",
  },
  {
    id: 5,
    title: "Security alert",
    description: "A new login was detected from an unrecognized device.",
    category: "Security",
    time: "Yesterday",
    date: "Yesterday",
    unread: false,
    priority: "High",
    icon: ShieldAlert,
    color: "bg-red-50 text-red-600",
  },
  {
    id: 6,
    title: "Upcoming examination",
    description: "The next examination schedule requires your approval.",
    category: "Academics",
    time: "Yesterday",
    date: "Yesterday",
    unread: false,
    priority: "Normal",
    icon: CalendarDays,
    color: "bg-cyan-50 text-cyan-600",
  },
];

const categories = [
  "All",
  "Admissions",
  "Employees",
  "Finance",
  "Reports",
  "Security",
  "Academics",
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialData);
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const filtered = useMemo(() => {
    return notifications.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Unread" && item.unread) ||
        (activeTab === "Read" && !item.unread);

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesTab && matchesSearch;
    });
  }, [notifications, activeCategory, activeTab, search]);

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  };

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, unread: false }))
    );
  };

  const removeNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((item) => item.id !== id)
    );
    setSelected(null);
  };

  return (
    <div className="min-h-full bg-[#f4f7f9] p-4 md:p-7">

      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-[#27849b] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#27849b]" />
            SUPER ADMINISTRATOR
          </div>

          <h1 className="text-2xl md:text-3xl font-semibold text-[#17384f]">
            Notification Center
          </h1>

          <p className="text-xs text-slate-500 mt-2">
            Stay informed about everything happening across your organization.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="flex items-center gap-2 bg-[#17384f] hover:bg-[#24516c] text-white rounded-lg px-4 py-3 text-xs"
        >
          <CheckCheck size={15} />
          Mark all as read
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Total notifications</p>
          <h2 className="text-2xl font-semibold text-[#17384f] mt-2">
            {notifications.length}
          </h2>
          <p className="text-[10px] text-slate-400 mt-2">
            All organization updates
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Unread notifications</p>
          <h2 className="text-2xl font-semibold text-[#2586a3] mt-2">
            {unreadCount}
          </h2>
          <p className="text-[10px] text-slate-400 mt-2">
            Require your attention
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Read notifications</p>
          <h2 className="text-2xl font-semibold text-emerald-600 mt-2">
            {notifications.length - unreadCount}
          </h2>
          <p className="text-[10px] text-slate-400 mt-2">
            Already reviewed
          </p>
        </div>

      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-[230px_minmax(0,1fr)] gap-5">

        {/* Left Category Panel */}
        <aside className="bg-white border border-slate-200 rounded-xl p-4 h-fit">

          <h3 className="text-sm font-semibold text-[#17384f] mb-4">
            Categories
          </h3>

          <div className="space-y-1">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? notifications.length
                  : notifications.filter(
                      (item) => item.category === category
                    ).length;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-xs transition ${
                    activeCategory === category
                      ? "bg-[#eaf4f6] text-[#2586a3] font-semibold"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-100 mt-5 pt-5">
            <div className="flex items-center gap-2 text-slate-500 mb-3">
              <SlidersHorizontal size={15} />
              <span className="text-xs font-semibold">Preferences</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-5">
              Manage your notification preferences from Settings.
            </p>
          </div>
        </aside>

        {/* Notification Feed */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden min-w-0">

          {/* Feed Header */}
          <div className="p-4 md:p-5 border-b border-slate-100">

            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <div>
                <h3 className="font-semibold text-[#17384f] text-sm">
                  Recent activity
                </h3>
                <p className="text-[10px] text-slate-400 mt-1">
                  Your latest organization updates
                </p>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-[#2586a3]" />
                {unreadCount} unread
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3">

              <div className="flex items-center gap-1">
                {["All", "Unread", "Read"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-2 rounded-lg text-[11px] ${
                      activeTab === tab
                        ? "bg-[#17384f] text-white"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 w-full sm:w-60">
                <Search size={14} className="text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notifications..."
                  className="text-xs outline-none w-full"
                />
              </div>

            </div>
          </div>

          {/* Feed Items */}
          <div className="divide-y divide-slate-100">

            {filtered.length > 0 ? (
              filtered.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className={`p-4 md:p-5 flex gap-3 md:gap-4 hover:bg-slate-50/70 transition ${
                      item.unread ? "bg-[#f8fcfd]" : ""
                    }`}
                  >

                    <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${item.color}`}>
                      <Icon size={19} />
                    </div>

                    <div className="flex-1 min-w-0">

                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xs font-semibold text-[#17384f]">
                          {item.title}
                        </h4>

                        {item.unread && (
                          <span className="w-2 h-2 rounded-full bg-[#2586a3]" />
                        )}

                        {item.priority === "High" && (
                          <span className="bg-red-50 text-red-600 px-2 py-1 rounded text-[9px]">
                            High priority
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-500 mt-2 leading-5">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Clock size={11} />
                          {item.time}
                        </span>

                        <span className="text-[10px] text-[#2586a3]">
                          {item.category}
                        </span>
                      </div>

                    </div>

                    <div className="flex flex-col items-end justify-between gap-3">

                      <button
                        onClick={() => setSelected(item)}
                        className="text-slate-400 hover:text-[#2586a3]"
                        title="View details"
                      >
                        <ArrowUpRight size={17} />
                      </button>

                      <div className="flex items-center gap-2">
                        {item.unread && (
                          <button
                            onClick={() => markRead(item.id)}
                            className="text-[10px] text-[#2586a3] whitespace-nowrap"
                          >
                            Mark read
                          </button>
                        )}

                        <button
                          onClick={() => removeNotification(item.id)}
                          className="text-slate-300 hover:text-red-500"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-16 text-center">
                <Bell size={30} className="mx-auto text-slate-300 mb-3" />
                <p className="text-sm text-slate-500">
                  No notifications found
                </p>
              </div>
            )}

          </div>

          <div className="px-5 py-3 border-t border-slate-100 text-[10px] text-slate-400">
            Showing {filtered.length} of {notifications.length} notifications
          </div>

        </section>

      </div>

      {/* Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl">

            <div className="flex justify-between items-center mb-5">
              <h3 className="font-semibold text-[#17384f]">
                Notification details
              </h3>
              <button onClick={() => setSelected(null)}>
                <X size={18} />
              </button>
            </div>

            <h4 className="text-sm font-semibold text-[#17384f]">
              {selected.title}
            </h4>

            <p className="text-xs text-slate-500 leading-6 mt-3">
              {selected.description}
            </p>

            <div className="mt-5 space-y-3 text-xs text-slate-500">
              <p>Category: {selected.category}</p>
              <p>Time: {selected.time}</p>
              <p>Priority: {selected.priority}</p>
              <p>Status: {selected.unread ? "Unread" : "Read"}</p>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => {
                  markRead(selected.id);
                  setSelected(null);
                }}
                className="px-4 py-2 rounded-lg bg-[#17384f] text-white text-xs"
              >
                Mark as read
              </button>
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Notifications;

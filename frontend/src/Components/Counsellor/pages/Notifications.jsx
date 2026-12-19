
import { useState } from "react";
import {
  Bell,
  CheckCheck,
  Trash2,
  Search,
  UserPlus,
  CalendarClock,
  GraduationCap,
  FileText,
  Target,
  Info,
  Check,
} from "lucide-react";

function Notifications() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Lead Assigned",
      message: "A new lead, Rahul Sharma, has been assigned to you.",
      time: "10 minutes ago",
      type: "lead",
      read: false,
    },
    {
      id: 2,
      title: "Follow-up Reminder",
      message: "You have a follow-up scheduled with Priya Patel today.",
      time: "30 minutes ago",
      type: "followup",
      read: false,
    },
    {
      id: 3,
      title: "Admission Updated",
      message: "The admission status of Amit Verma has been updated.",
      time: "2 hours ago",
      type: "admission",
      read: false,
    },
    {
      id: 4,
      title: "Target Achievement",
      message: "You have completed 80% of your monthly admission target.",
      time: "Yesterday",
      type: "target",
      read: true,
    },
    {
      id: 5,
      title: "Documents Pending",
      message: "Documents are pending for student Neha Singh.",
      time: "Yesterday",
      type: "document",
      read: true,
    },
    {
      id: 6,
      title: "System Update",
      message: "Your counsellor dashboard has been updated successfully.",
      time: "2 days ago",
      type: "info",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const iconMap = {
    lead: UserPlus,
    followup: CalendarClock,
    admission: GraduationCap,
    target: Target,
    document: FileText,
    info: Info,
  };

  const colorMap = {
    lead: "bg-blue-100 text-blue-600",
    followup: "bg-orange-100 text-orange-600",
    admission: "bg-green-100 text-green-600",
    target: "bg-purple-100 text-purple-600",
    document: "bg-red-100 text-red-600",
    info: "bg-slate-100 text-slate-600",
  };

  const filteredNotifications = notifications.filter((item) => {
    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Unread" && !item.read) ||
      (activeTab === "Read" && item.read);

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.message.toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated with your latest activities and reminders.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>

          <button
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              <Bell size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Notifications</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {notifications.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
              <Bell size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Unread</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {unreadCount}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-100 p-3 text-green-600">
              <CheckCheck size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Read</p>
              <h2 className="text-2xl font-bold text-slate-800">
                {notifications.length - unreadCount}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", "Unread", "Read"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  activeTab === tab
                    ? "bg-[#087f83] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab}
                {tab === "Unread" && unreadCount > 0 && (
                  <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-[#087f83]"
            />
          </div>
        </div>

        <div>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((item) => {
              const Icon = iconMap[item.type] || Info;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col gap-4 border-b border-slate-100 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start ${
                    !item.read ? "bg-teal-50/30" : "bg-white"
                  }`}
                >
                  <div
                    className={`shrink-0 rounded-xl p-3 ${
                      colorMap[item.type] || colorMap.info
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-800">
                        {item.title}
                      </h3>
                      {!item.read && (
                        <span className="h-2 w-2 rounded-full bg-[#087f83]" />
                      )}
                      {!item.read && (
                        <span className="text-xs font-medium text-[#087f83]">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-slate-600">
                      {item.message}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {item.time}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {!item.read && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        title="Mark as read"
                        className="rounded-lg p-2 text-[#087f83] hover:bg-teal-50"
                      >
                        <Check size={18} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      title="Delete notification"
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-5 py-16 text-center">
              <Bell className="mx-auto mb-3 text-slate-300" size={42} />
              <h3 className="font-semibold text-slate-700">
                No notifications found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Your notifications will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;


import { useState } from "react";
import {
  CalendarDays,
  FileCheck2,
  Wallet,
  FolderOpen,
  ChevronRight,
  Check,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "React lab starts today",
      description:
        "Bring your laptop and make sure Node.js is installed before the session.",
      time: "Today",
      icon: CalendarDays,
      color: "bg-sky-100 text-sky-800",
      unread: true,
    },
    {
      id: 2,
      title: "React midterm date announced",
      description:
        "Your midterm is scheduled for 24 Dec 2026 in Lab 02.",
      time: "Today",
      icon: FileCheck2,
      color: "bg-violet-100 text-violet-800",
      unread: true,
    },
    {
      id: 3,
      title: "Fee instalment reminder",
      description:
        "Your remaining balance of ₹5,000 is due on 27 Dec 2026.",
      time: "Yesterday",
      icon: Wallet,
      color: "bg-amber-100 text-amber-800",
      unread: true,
    },
    {
      id: 4,
      title: "New study material available",
      description:
        "The React Hooks Quick Reference is ready to download.",
      time: "Yesterday",
      icon: FolderOpen,
      color: "bg-emerald-100 text-emerald-800",
      unread: true,
    },
  ]);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f1f7f7] p-5 sm:p-7">
      <div className="w-full">
        <h1 className="text-2xl font-bold text-[#173746] sm:text-3xl">
          Notifications
        </h1>

        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Keep up with institute announcements and reminders.
        </p>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#173746]">
                Institute Updates
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                {unreadCount} unread notifications
              </p>
            </div>

            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-[#286b7d] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Mark all as read
            </button>
          </div>

          <div className="mt-4 divide-y divide-slate-200">
            {notifications.map((notification) => {
              const Icon = notification.icon;

              return (
                <div
                  key={notification.id}
                  className={`flex items-center gap-3 py-4 ${
                    notification.unread ? "" : "opacity-70"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${notification.color}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {notification.title}
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-slate-600">
                      {notification.description} · {notification.time}
                    </p>
                  </div>

                  {notification.unread && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      title="Mark as read"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#27869a] hover:bg-sky-50"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#27869a]" />
                    </button>
                  )}

                  {!notification.unread && (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center text-emerald-600">
                      <Check size={17} />
                    </span>
                  )}

                  <ChevronRight
                    size={18}
                    className="shrink-0 text-slate-500"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <footer className="mt-6 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <span>Nettech India Institute · Thane Campus</span>
          <span>Student portal · Demo session</span>
        </footer>
      </div>
    </div>
  );
};

export default Notifications;

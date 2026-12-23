import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CalendarDays,
  FileCheck2,
  Wallet,
  FolderOpen,
  MessageCircle,
  Bell,
  ChevronRight,
  Check,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import notificationService from "../../../Services/notificationService";

const notificationStyles = {
  PAYMENT: {
    icon: Wallet,
    color: "bg-amber-100 text-amber-800",
  },
  DOUBT: {
    icon: MessageCircle,
    color: "bg-sky-100 text-sky-800",
  },
  EXAM: {
    icon: FileCheck2,
    color: "bg-violet-100 text-violet-800",
  },
  ASSIGNMENT: {
    icon: FolderOpen,
    color: "bg-emerald-100 text-emerald-800",
  },
  ANNOUNCEMENT: {
    icon: CalendarDays,
    color: "bg-indigo-100 text-indigo-800",
  },
  GENERAL: {
    icon: Bell,
    color: "bg-slate-100 text-slate-700",
  },
};

const Notifications = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  // Fetch real notifications from Django
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await notificationService.getNotifications();

      setNotifications(response.notifications || []);
      setUnreadCount(response.unread_count || 0);
    } catch (err) {
      setError(
        err.message || "Failed to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Mark one notification as read
  const markAsRead = async (id) => {
    const notification = notifications.find(
      (item) => item.id === id
    );

    if (!notification || notification.is_read) {
      return;
    }

    try {
      await notificationService.markAsRead(id);

      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, is_read: true }
            : item
        )
      );

      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      setError(
        err.message || "Failed to update notification."
      );
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    if (unreadCount === 0) {
      return;
    }

    try {
      setUpdating(true);

      await notificationService.markAllAsRead();

      setNotifications((prev) =>
        prev.map((item) => ({
          ...item,
          is_read: true,
        }))
      );

      setUnreadCount(0);
    } catch (err) {
      setError(
        err.message || "Failed to update notifications."
      );
    } finally {
      setUpdating(false);
    }
  };

  // Open notification's related page
  const handleNotificationClick = async (notification) => {
    await markAsRead(notification.id);

    if (notification.related_url) {
      navigate(notification.related_url);
    }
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
              disabled={unreadCount === 0 || updating}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-[#286b7d] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {updating
                ? "Updating..."
                : "Mark all as read"}
            </button>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <LoaderCircle
                size={30}
                className="animate-spin text-[#27869a]"
              />

              <p className="mt-3 text-sm">
                Loading notifications...
              </p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <Bell size={40} className="text-slate-300" />

              <h3 className="mt-4 font-semibold text-slate-700">
                No notifications yet
              </h3>

              <p className="mt-1 text-sm">
                Institute updates will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-200">
              {notifications.map((notification) => {
                const style =
                  notificationStyles[
                    notification.notification_type
                  ] || notificationStyles.GENERAL;

                const Icon = style.icon;

                return (
                  <div
                    key={notification.id}
                    className={`flex items-center gap-3 py-4 ${
                      notification.is_read
                        ? "opacity-70"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${style.color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleNotificationClick(notification)
                      }
                      className="min-w-0 flex-1 text-left"
                    >
                      <h3 className="text-sm font-semibold text-slate-800">
                        {notification.title}
                      </h3>

                      <p className="mt-1 text-sm leading-5 text-slate-600">
                        {notification.message}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {notification.time ||
                          "Institute notification"}
                      </p>
                    </button>

                    {!notification.is_read ? (
                      <button
                        onClick={() =>
                          markAsRead(notification.id)
                        }
                        title="Mark as read"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#27869a] hover:bg-sky-50"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#27869a]" />
                      </button>
                    ) : (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center text-emerald-600">
                        <Check size={17} />
                      </span>
                    )}

                    <ChevronRight
                      size={18}
                      className="shrink-0 text-slate-400"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <footer className="mt-6 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <span>Nettech India Institute · Thane Campus</span>
          <span>Student portal</span>
        </footer>
      </div>
    </div>
  );
};

export default Notifications;
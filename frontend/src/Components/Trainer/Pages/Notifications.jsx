
import { useState } from "react";
import {
  ClipboardCheck,
  ClipboardList,
  Upload,
  FileCheck,
  Check,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Attendance marked for FSD-101",
      category: "Attendance",
      time: "Today",
      icon: ClipboardCheck,
      read: false,
    },
    {
      id: 2,
      title: "New submissions for Python functions and modules",
      category: "Assignments",
      time: "Today",
      icon: ClipboardList,
      read: false,
    },
    {
      id: 3,
      title: "React component patterns added",
      category: "Study Materials",
      time: "Yesterday",
      icon: Upload,
      read: false,
    },
    {
      id: 4,
      title: "Data analysis quiz results published",
      category: "Examinations",
      time: "This week",
      icon: FileCheck,
      read: false,
    },
  ]);

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  return (
    <div className="min-h-full bg-[#f1f7f8] px-5 py-6 sm:px-8">

      {/* Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#243b4b]">
          Notifications
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          See updates across your trainer workspace.
        </p>
      </div>

      {/* Notification Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-5">

        {/* Card Header */}
        <div className="flex items-center justify-between gap-3 mb-3">

          <h2 className="text-sm font-semibold text-[#243b4b]">
            Workspace Updates
          </h2>

          <button
            onClick={handleMarkAllRead}
            disabled={notifications.every((item) => item.read)}
            className="px-3 py-2 border border-gray-200
            rounded-lg text-xs sm:text-sm text-[#176b80]
            hover:bg-gray-50 transition disabled:opacity-50
            disabled:cursor-not-allowed whitespace-nowrap"
          >
            Mark all as read
          </button>

        </div>

        {/* Notifications List */}
        <div>

          {notifications.map((notification, index) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className={`flex items-center gap-3 py-3
                ${
                  index !== notifications.length - 1
                    ? "border-b border-gray-200"
                    : ""
                }`}
              >

                {/* Icon */}
                <div className="w-8 h-8 rounded-lg bg-[#e8f3f5]
                flex items-center justify-center shrink-0">

                  {notification.read ? (
                    <Check
                      size={15}
                      className="text-gray-400"
                    />
                  ) : (
                    <Icon
                      size={15}
                      className="text-[#176b80]"
                    />
                  )}

                </div>

                {/* Notification Content */}
                <div className="min-w-0 flex-1">

                  <p
                    className={`text-xs sm:text-sm ${
                      notification.read
                        ? "text-gray-500"
                        : "font-medium text-[#243b4b]"
                    }`}
                  >
                    {notification.title}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {notification.category} · {notification.time}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:justify-between
      gap-2 border-t border-gray-200 mt-5 pt-4 text-sm text-gray-500">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </div>

    </div>
  );
};

export default Notifications;

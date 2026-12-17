
import React, { useState } from 'react';
import {
  Home,
  ChevronRight,
  CalendarDays,
  UserRoundPlus,
  Check,
  CalendarCheck,
  CheckCheck,
} from 'lucide-react';

// Notifications page displaying recent branch updates.
const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New student enquiry received',
      description: 'Aarav Sharma · Full Stack Development',
      time: '17 Dec · 9:34 pm',
      icon: UserRoundPlus,
      read: false,
    },
    {
      id: 2,
      title: 'Follow-up completed',
      description: 'Ananya Desai · Data Science & AI',
      time: '17 Dec · 8:57 pm',
      icon: Check,
      read: false,
    },
    {
      id: 3,
      title: 'Counselling session scheduled',
      description: 'Rohan Mehta · Cyber Security',
      time: '17 Dec · 8:20 pm',
      icon: CalendarCheck,
      read: false,
    },
  ]);

  // Mark all notifications as read.
  const handleMarkAllRead = () => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] px-5 py-6 md:px-7">

      {/* Breadcrumb and date */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-2 text-[15px] text-[#536775]">
          <Home size={17} />

          <span>Sales Workspace</span>

          <ChevronRight size={17} />

          <span className="font-semibold text-[#263e4e]">
            Notifications
          </span>
        </div>

        <div className="flex items-center gap-2 text-[15px] text-[#687985]">
          <CalendarDays size={18} />
          <span>Thu, 17 Dec, 2026</span>
        </div>

      </div>

      {/* Page heading */}
      <div className="mb-7">
        <h1 className="text-[32px] font-bold leading-tight text-[#18384c] md:text-[40px]">
          Notifications
        </h1>

        <p className="mt-2 text-[16px] text-[#71818b]">
          Thane Branch · Sales & Counselling
        </p>
      </div>

      {/* Branch notifications card */}
      <div className="rounded-2xl border border-[#dfe7e9] bg-white p-5 md:p-6">

        {/* Card heading and mark all read button */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-[21px] font-bold text-[#263e4e]">
              Branch Notifications
            </h2>

            <p className="mt-2 text-[16px] text-[#71818b]">
              Latest updates for your branch.
            </p>
          </div>

          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-2 rounded-xl border border-[#dfe5e7] bg-white px-4 py-3 text-[15px] font-medium text-[#536775] transition hover:bg-[#f7fafb]"
          >
            <CheckCheck size={17} />
            Mark all read
          </button>

        </div>

        {/* Notifications list */}
        <div>
          {notifications.map((notification, index) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className={`flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between ${
                  index !== notifications.length - 1
                    ? 'border-b border-[#e5eaed]'
                    : ''
                }`}
              >

                {/* Notification details */}
                <div className="flex min-w-0 items-center gap-4">

                  <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-[#eaf4f6] text-[#287d91]">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-[16px] ${
                          notification.read
                            ? 'font-medium text-[#536775]'
                            : 'font-semibold text-[#263e4e]'
                        }`}
                      >
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-[#278ba0]" />
                      )}
                    </div>

                    <p className="mt-1 text-[15px] text-[#71818b]">
                      {notification.description}
                    </p>
                  </div>

                </div>

                {/* Notification time */}
                <span className="shrink-0 pl-[62px] text-[14px] text-[#71818b] sm:pl-0 sm:text-right">
                  {notification.time}
                </span>

              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {notifications.length === 0 && (
          <div className="py-10 text-center text-[#71818b]">
            No notifications available.
          </div>
        )}

      </div>

      {/* Page footer */}
      <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe7e9] pt-4 text-[14px] text-[#71818b]">
        <p>
          Nettech India · Sales & Counselling Workspace
        </p>

        <p>
          Thane Branch · Sample data · Changes reset on reload
        </p>
      </footer>

    </div>
  );
};

export default Notifications;

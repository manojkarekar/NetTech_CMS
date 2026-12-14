
import {
  Search,
  HelpCircle,
  Bell,
  ChevronDown
} from "lucide-react";

export const Topbar = ({
  role = "Super Admin",
  title = "Dashboard",

  user = {
    name: "Vikram Desai",
    designation: "Super Administrator",
    initials: "VD"
  },

  notificationCount = 4,
  onSearch
}) => {

  return (
    <header className="h-[70px] bg-white border-b border-slate-200 px-5 md:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">

      {/* ================= Breadcrumb ================= */}
      <div className="flex items-center gap-2 text-xs min-w-0">

        <span className="text-slate-400 hidden sm:block">
          {role}
        </span>

        <span className="text-slate-300 hidden sm:block">
          ›
        </span>

        <h2 className="font-semibold text-slate-700 truncate">
          {title}
        </h2>

      </div>

      {/* ================= Right Actions ================= */}
      <div className="flex items-center gap-3 md:gap-5">

        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">

          <Search
            size={16}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="bg-transparent outline-none text-xs w-32 md:w-44 text-slate-700 placeholder:text-slate-400"
          />

          <span className="text-[10px] text-slate-400 border rounded px-1.5 py-0.5">
            Ctrl K
          </span>

        </div>

        {/* Help */}
        <button
          type="button"
          title="Help"
          className="text-slate-500 hover:text-[#2586a3] transition"
        >
          <HelpCircle size={19} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          title="Notifications"
          className="relative text-slate-500 hover:text-[#2586a3] transition"
        >

          <Bell size={19} />

          {notificationCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[9px] min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
              {notificationCount}
            </span>
          )}

        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 cursor-pointer">

          <div className="w-9 h-9 bg-[#2586a3] rounded-lg flex items-center justify-center text-white text-xs font-bold">
            {user.initials}
          </div>

          <div className="hidden md:block">

            <h4 className="text-xs font-semibold text-slate-800">
              {user.name}
            </h4>

            <p className="text-[10px] text-slate-400">
              {user.designation}
            </p>

          </div>

          <ChevronDown
            size={15}
            className="text-slate-400 hidden md:block"
          />

        </div>

      </div>

    </header>
  );
};

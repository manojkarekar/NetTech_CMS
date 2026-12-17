
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  HelpCircle,
  Bell,
  ChevronDown,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../features/auth/context/AuthContext";

function getInitials(nameOrEmail) {
  if (!nameOrEmail) return "U";
  const parts = nameOrEmail.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return nameOrEmail.slice(0, 2).toUpperCase();
}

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
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayName = authUser?.full_name || authUser?.email || user.name;
  const displayRole =
    authUser?.roles?.[0]?.role_name ||
    (authUser?.is_superuser ? "Super Administrator" : user.designation);
  const displayInitials = authUser ? getInitials(displayName) : user.initials;

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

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
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 cursor-pointer text-left rounded-lg px-1.5 py-1 hover:bg-slate-50 transition"
          >

            <div className="w-9 h-9 bg-[#2586a3] rounded-lg flex items-center justify-center text-white text-xs font-bold">
              {displayInitials}
            </div>

            <div className="hidden md:block">

              <h4 className="text-xs font-semibold text-slate-800">
                {displayName}
              </h4>

              <p className="text-[10px] text-slate-400">
                {displayRole}
              </p>

            </div>

            <ChevronDown
              size={15}
              className={`text-slate-400 hidden md:block transition-transform ${
                menuOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-50">
              <div className="px-3.5 py-2 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-800 truncate">
                  {displayName}
                </p>
                {authUser?.email && (
                  <p className="text-[11px] text-slate-400 truncate">
                    {authUser.email}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full mt-1 px-3.5 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2 transition cursor-pointer disabled:opacity-60"
              >
                <LogOut size={15} />
                <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
};

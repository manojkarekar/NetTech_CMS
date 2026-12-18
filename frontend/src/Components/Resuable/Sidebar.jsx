
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../features/auth/context/AuthContext";

function getInitials(nameOrEmail) {
  if (!nameOrEmail) return "U";
  const parts = nameOrEmail.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return nameOrEmail.slice(0, 2).toUpperCase();
}

export const Sidebar = ({
  menuItems = [],
  role = "Administrator",
  user = {
    name: "Vikram Desai",
    designation: "Super Administrator",
    initials: "VD",
    branch: "Head Office"
  }
}) => {
  const { user: authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const displayName = authUser?.full_name || authUser?.email || user.name;
  const displayBranch =
    authUser?.branches?.[0]?.name ||
    (authUser?.is_superuser ? "All Branches" : user.branch || role);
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
    <aside className="w-[250px] h-screen bg-[#102f43] text-white flex flex-col shrink-0">

      {/* ================= Logo ================= */}
      <div className="h-[70px] px-5 flex items-center gap-3 border-b border-white/10 shrink-0">

        <div className="w-10 h-10 bg-[#2586a3] rounded-lg flex items-center justify-center font-bold text-xl">
          N
        </div>

        <div>
          <h2 className="font-bold tracking-wide text-sm">
            NETTECH
          </h2>

          <p className="text-[9px] tracking-[3px] text-slate-400">
            INDIA
          </p>
        </div>

      </div>

      {/* ================= Workspace ================= */}
      <div className="px-5 pt-6 pb-3 shrink-0">
        <p className="text-[10px] text-slate-400 tracking-[2px] font-semibold">
          WORKSPACE
        </p>
      </div>

      {/* ================= Navigation ================= */}
      <nav className="flex-1 overflow-y-auto px-2 pb-3 space-y-1">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) => `
                flex items-center justify-between
                px-3 py-2.5 rounded-lg text-sm
                transition-all duration-200

                ${
                  isActive
                    ? "bg-[#2586a3] text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }
              `}
            >

              <div className="flex items-center gap-3 min-w-0">

                {Icon && (
                  <Icon size={17} className="shrink-0" />
                )}

                <span className="truncate">
                  {item.title}
                </span>

              </div>

              {/* Notification Badge */}
              {item.badge > 0 && (
                <span className="bg-red-500 text-white text-[10px] min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}

            </NavLink>
          );

        })}

      </nav>

      {/* ================= User Profile ================= */}
      <div className="border-t border-white/10 p-4 shrink-0">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-lg bg-[#2586a3] flex items-center justify-center text-xs font-bold shrink-0">
            {displayInitials}
          </div>

          <div className="flex-1 min-w-0">

            <h4 className="text-sm font-semibold truncate">
              {displayName}
            </h4>

            <p className="text-[10px] text-slate-400 truncate">
              {displayBranch}
            </p>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Sign Out"
            aria-label="Sign Out"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer disabled:opacity-60 shrink-0"
          >
            <LogOut size={16} />
          </button>

        </div>

      </div>

    </aside>
  );
};

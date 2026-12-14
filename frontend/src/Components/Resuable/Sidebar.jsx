
import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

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
            {user.initials}
          </div>

          <div className="flex-1 min-w-0">

            <h4 className="text-sm font-semibold truncate">
              {user.name}
            </h4>

            <p className="text-[10px] text-slate-400 truncate">
              {user.branch || role}
            </p>

          </div>

          <ChevronRight
            size={17}
            className="text-slate-400 shrink-0"
          />

        </div>

      </div>

    </aside>
  );
};

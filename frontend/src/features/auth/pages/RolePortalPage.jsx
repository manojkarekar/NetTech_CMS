import { useNavigate } from "react-router-dom";
import { Building2, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const RolePortalPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-[70px] bg-[#102f43] text-white px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#2586a3] rounded-lg flex items-center justify-center font-bold text-lg">
            N
          </div>
          <div>
            <h1 className="font-bold tracking-wide text-sm">NETTECH</h1>
            <p className="text-[9px] tracking-[3px] text-slate-400">INDIA</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition cursor-pointer"
        >
          <LogOut size={15} />
          <span>Sign Out</span>
        </button>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-6 md:p-10 space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2586a3]">
            Authenticated Session
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-800">
            Welcome, {user?.full_name || user?.email}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your workspace is scoped to the active roles and branches below.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-3">
                <ShieldCheck size={16} className="text-[#2586a3]" />
                <span>Assigned Roles</span>
              </div>
              <div className="space-y-2">
                {(user?.roles || []).length > 0 ? (
                  user.roles.map((r) => (
                    <div
                      key={r.id}
                      className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 flex items-center justify-between"
                    >
                      <span className="font-semibold text-slate-800">{r.role_name}</span>
                      <span className="text-slate-500">
                        {r.branch_name || "All Branches"}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">No active roles assigned.</p>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-3">
                <Building2 size={16} className="text-[#2586a3]" />
                <span>Branch Scope & Permissions</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(user?.permissions || []).length > 0 ? (
                  user.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="text-[11px] bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md"
                    >
                      {perm}
                    </span>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">Standard role access.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RolePortalPage;

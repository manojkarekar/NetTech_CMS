import { Building2, ShieldCheck } from "lucide-react";
import { useAuth } from "../../features/auth/context/AuthContext";

const BranchManagerDashboard = () => {
  const { user } = useAuth();
  const branchName = user?.branches?.[0]?.name || "Assigned Branch";

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2586a3]">
          Branch Manager Workspace
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#102f43]">
          Welcome, {user?.full_name || user?.email}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          You are signed in as Branch Manager for <strong>{branchName}</strong>.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2">
              <Building2 size={16} className="text-[#2586a3]" />
              <span>Assigned Branch Scope</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">{branchName}</p>
            <p className="text-xs text-slate-500 mt-1">
              All branch operations, students, batches, trainers, and reports are scoped to your assigned branch.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2">
              <ShieldCheck size={16} className="text-[#2586a3]" />
              <span>Active Role</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">
              {user?.roles?.[0]?.role_name || "Branch Manager"}
            </p>
            <p className="text-xs text-slate-500 mt-1">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchManagerDashboard;

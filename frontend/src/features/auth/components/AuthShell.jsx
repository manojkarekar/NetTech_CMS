import {
  Briefcase,
  Building2,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

const ROLES = [
  {
    name: "Super Admin",
    icon: ShieldCheck,
    scope: "All branches; manage users, roles, courses, settings & reports.",
  },
  {
    name: "Branch Manager",
    icon: Building2,
    scope: "Assigned branch only; oversee students, batches, trainers & approvals.",
  },
  {
    name: "HR",
    icon: Users,
    scope: "Recruitment, interviews, onboarding, employee records & leave.",
  },
  {
    name: "Sales / Counsellor",
    icon: TrendingUp,
    scope: "Student leads, follow-ups, counselling & admission conversion.",
  },
  {
    name: "Trainer",
    icon: UserCheck,
    scope: "Assigned batches, sessions, attendance, assignments, exams & marks.",
  },
  {
    name: "Student",
    icon: GraduationCap,
    scope: "Own profile, courses, timetable, attendance, results & fee status.",
  },
  {
    name: "Employee / Staff",
    icon: Briefcase,
    scope: "Own profile, attendance, leave requests & assigned tasks.",
  },
];

export const AuthShell = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
      {/* Left Brand & Role Overview Panel */}
      <aside className="lg:w-[460px] xl:w-[500px] bg-[#102f43] text-white p-8 lg:p-10 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo matching Sidebar.jsx */}
          <div className="flex items-center gap-3 pb-8 border-b border-white/10">
            <div className="w-11 h-11 bg-[#2586a3] rounded-lg flex items-center justify-center font-bold text-xl shadow-sm">
              N
            </div>
            <div>
              <h1 className="font-bold tracking-wide text-base">NETTECH</h1>
              <p className="text-[10px] tracking-[3px] text-slate-400">INDIA</p>
            </div>
          </div>

          <div className="mt-8">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-[#7fd3ec] bg-white/10 px-3 py-1 rounded-full">
              Role-Based Access Control
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-snug">
              Institute Management System
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Sign in to your centralized multi-branch workspace. Access is automatically scoped to your assigned role and branch.
            </p>
          </div>

          {/* Role Directory */}
          <div className="mt-7 space-y-2.5">
            <p className="text-[10px] text-slate-400 tracking-[2px] font-semibold uppercase">
              Supported Roles
            </p>
            <div className="space-y-2">
              {ROLES.map((role) => {
                const Icon = role.icon;
                return (
                  <div
                    key={role.name}
                    className="flex items-start gap-3 p-2.5 rounded-lg bg-white/5 border border-white/10"
                  >
                    <div className="w-7 h-7 rounded-md bg-[#2586a3]/30 text-[#7fd3ec] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">{role.name}</p>
                      <p className="text-[11px] text-slate-300 leading-snug">{role.scope}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <span>Nettech India CMS / ERP</span>
          <span>Branch-Isolated Security</span>
        </div>
      </aside>

      {/* Right Form Container */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-7 sm:p-9">
          {children}
        </div>
      </main>
    </div>
  );
};


import { useState } from "react";
import {
  Target,
  TrendingUp,
  Users,
  GraduationCap,
  IndianRupee,
  CalendarDays,
  Award,
  BarChart3,
} from "lucide-react";

const initialTargets = [
  {
    id: 1,
    title: "Student Enquiries",
    achieved: 85,
    target: 100,
    unit: "enquiries",
    icon: Users,
    color: "bg-blue-500",
    light: "bg-blue-50 text-blue-700",
  },
  {
    id: 2,
    title: "Admissions",
    achieved: 32,
    target: 50,
    unit: "admissions",
    icon: GraduationCap,
    color: "bg-emerald-500",
    light: "bg-emerald-50 text-emerald-700",
  },
  {
    id: 3,
    title: "Follow-ups",
    achieved: 120,
    target: 150,
    unit: "follow-ups",
    icon: CalendarDays,
    color: "bg-violet-500",
    light: "bg-violet-50 text-violet-700",
  },
  {
    id: 4,
    title: "Revenue",
    achieved: 320000,
    target: 500000,
    unit: "revenue",
    icon: IndianRupee,
    color: "bg-amber-500",
    light: "bg-amber-50 text-amber-700",
  },
];

const weeklyPerformance = [
  { day: "Mon", enquiries: 12, admissions: 5 },
  { day: "Tue", enquiries: 18, admissions: 7 },
  { day: "Wed", enquiries: 15, admissions: 4 },
  { day: "Thu", enquiries: 22, admissions: 8 },
  { day: "Fri", enquiries: 17, admissions: 6 },
  { day: "Sat", enquiries: 25, admissions: 9 },
  { day: "Sun", enquiries: 10, admissions: 3 },
];

function TargetsPerformance() {
  const [period, setPeriod] = useState("Monthly");
  const [targets] = useState(initialTargets);

  const totalAchieved = targets.reduce(
    (sum, item) => sum + item.achieved,
    0
  );

  const totalTarget = targets.reduce(
    (sum, item) => sum + item.target,
    0
  );

  const overallProgress = Math.round(
    (targets.reduce(
      (sum, item) => sum + item.achieved / item.target,
      0
    ) /
      targets.length) *
      100
  );

  const formatValue = (item, value) => {
    if (item.unit === "revenue") {
      return `₹${value.toLocaleString("en-IN")}`;
    }

    return value;
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 md:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Targets & Performance
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your counselling targets and achievements.
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#087f83]"
        >
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
          <option value="Quarterly">Quarterly</option>
          <option value="Yearly">Yearly</option>
        </select>
      </div>

      {/* Overall Performance */}
      <div className="mb-6 rounded-xl bg-gradient-to-r from-[#087f83] to-[#0c9b91] p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-white/80">
              <Target size={20} />
              <span className="text-sm font-medium">
                Overall {period} Performance
              </span>
            </div>

            <h2 className="mt-3 text-4xl font-bold">{overallProgress}%</h2>

            <p className="mt-2 text-sm text-white/80">
              Average achievement across all performance targets.
            </p>
          </div>

          <div className="rounded-xl bg-white/15 p-5">
            <Award size={42} />
            <p className="mt-2 text-sm font-semibold">
              Keep up the good work!
            </p>
          </div>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>

      {/* Target Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {targets.map((item) => {
          const Icon = item.icon;
          const percentage = Math.min(
            Math.round((item.achieved / item.target) * 100),
            100
          );

          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-800">
                    {percentage}%
                  </h3>
                </div>

                <div className={`rounded-xl p-3 ${item.light}`}>
                  <Icon size={22} />
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs text-slate-500">
                  <span>{formatValue(item, item.achieved)} achieved</span>
                  <span>Target: {formatValue(item, item.target)}</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {item.target - item.achieved > 0
                    ? `${formatValue(item, item.target - item.achieved)} remaining`
                    : "Target achieved"}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Activity */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-800">
              Weekly Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enquiries and admissions throughout the week.
            </p>
          </div>

          <BarChart3 className="text-[#087f83]" size={23} />
        </div>

        <div className="space-y-5">
          {weeklyPerformance.map((day) => (
            <div
              key={day.day}
              className="grid grid-cols-[40px_1fr] items-center gap-3"
            >
              <span className="text-sm font-medium text-slate-500">
                {day.day}
              </span>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#087f83]"
                      style={{ width: `${(day.enquiries / 25) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 text-xs text-slate-500">
                    {day.enquiries}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${(day.admissions / 10) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 text-xs text-slate-500">
                    {day.admissions}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-5 border-t border-slate-100 pt-4">
          <span className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-[#087f83]" />
            Enquiries
          </span>
          <span className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            Admissions
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-700">
              <TrendingUp size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Targets Achieved</p>
              <h3 className="text-xl font-bold text-slate-800">
                {targets.filter((item) => item.achieved >= item.target).length}
              </h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
              <Target size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Targets In Progress</p>
              <h3 className="text-xl font-bold text-slate-800">
                {targets.filter((item) => item.achieved < item.target).length}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TargetsPerformance;

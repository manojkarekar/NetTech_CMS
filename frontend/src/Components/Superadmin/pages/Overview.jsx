/* eslint-disable react-hooks/immutability */

import { useState } from "react";
import {
  CalendarDays,
  Building2,
  GraduationCap,
  Users,
  UserRound,
  FileText,
  IndianRupee,
  Clock,
  BookOpen,
  Download,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

// ================= SAMPLE DATA =================

const stats = [
  {
    title: "Total Branches",
    value: "6",
    change: "+1",
    icon: Building2,
    color: "blue",
    positive: true,
  },
  {
    title: "Total Students",
    value: "2,484",
    change: "+8.2%",
    icon: GraduationCap,
    color: "green",
    positive: true,
  },
  {
    title: "Total Employees",
    value: "186",
    change: "+4.5%",
    icon: Users,
    color: "purple",
    positive: true,
  },
  {
    title: "Total Trainers",
    value: "112",
    change: "+6.7%",
    icon: UserRound,
    color: "orange",
    positive: true,
  },
  {
    title: "Total Admissions",
    value: "722",
    change: "+12.4%",
    icon: FileText,
    color: "blue",
    positive: true,
  },
  {
    title: "Total Revenue",
    value: "₹48.6L",
    change: "+10.6%",
    icon: IndianRupee,
    color: "green",
    positive: true,
  },
  {
    title: "Pending Fees",
    value: "₹8.85L",
    change: "-3.2%",
    icon: Clock,
    color: "orange",
    positive: false,
  },
  {
    title: "Active Courses",
    value: "12",
    change: "+2",
    icon: BookOpen,
    color: "purple",
    positive: true,
  },
];

const branches = [
  {
    name: "Thane",
    code: "THN",
    manager: "Rajesh Patil",
    students: 624,
    employees: 48,
    revenue: "₹12,51,000",
    status: "Active",
  },
  {
    name: "Andheri",
    code: "AND",
    manager: "Priya Shah",
    students: 512,
    employees: 38,
    revenue: "₹9,82,700",
    status: "Active",
  },
  {
    name: "Borivali",
    code: "BOR",
    manager: "Amit Deshmukh",
    students: 438,
    employees: 32,
    revenue: "₹7,68,200",
    status: "Active",
  },
  {
    name: "Dadar",
    code: "DDR",
    manager: "Neha Kulkarni",
    students: 386,
    employees: 29,
    revenue: "₹6,57,000",
    status: "Active",
  },
  {
    name: "Navi Mumbai",
    code: "NVM",
    manager: "Vikram Rao",
    students: 318,
    employees: 24,
    revenue: "₹5,93,000",
    status: "Active",
  },
  {
    name: "Panvel",
    code: "PNV",
    manager: "Smita Naik",
    students: 206,
    employees: 15,
    revenue: "₹6,08,100",
    status: "Active",
  },
];

const distribution = [
  { name: "Thane", value: 624, color: "#27899F" },
  { name: "Andheri", value: 512, color: "#69B3B9" },
  { name: "Borivali", value: 438, color: "#A1D2D1" },
  { name: "Dadar", value: 386, color: "#777FAF" },
  { name: "Navi Mumbai", value: 318, color: "#B2B8CB" },
  { name: "Panvel", value: 206, color: "#D3E5E5" },
];

const chartData = {
  Admissions: [480, 580, 500, 650, 610, 722],
  Revenue: [350, 430, 390, 520, 570, 680],
  Enrollments: [420, 510, 460, 590, 620, 700],
  Courses: [8, 9, 9, 10, 11, 12],
  Performance: [72, 78, 75, 82, 86, 91],
};

const months = ["Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

// ================= STAT CARD =================

function StatCard({ item }) {
  const Icon = item.icon;

  const colorStyles = {
    blue: "bg-sky-50 text-sky-700",
    green: "bg-emerald-50 text-emerald-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className={`rounded-lg p-2.5 ${colorStyles[item.color]}`}>
          <Icon size={20} />
        </div>

        <p className="text-sm font-medium text-slate-600">
          {item.title}
        </p>
      </div>

      <h2 className="mt-3 text-2xl font-bold text-slate-800">
        {item.value}
      </h2>

      <div className="mt-2 flex items-center gap-1 text-xs">
        {item.positive ? (
          <ArrowUpRight size={15} className="text-emerald-600" />
        ) : (
          <ArrowDownRight size={15} className="text-emerald-600" />
        )}

        <span className="font-semibold text-emerald-700">
          {item.change}
        </span>

        <span className="text-slate-500">vs. last month</span>
      </div>
    </div>
  );
}

// ================= BAR CHART =================

function AnalyticsChart({ activeTab }) {
  const values = chartData[activeTab];
  const maxValue = Math.max(...values) * 1.15;
  const chartHeight = 180;

  return (
    <div className="mt-6 w-full">
      <div className="flex h-[210px]">
        <div className="flex flex-col justify-between pb-7 pr-3 text-right text-xs text-slate-500">
          {[800, 600, 400, 200, 0].map((number) => (
            <span key={number}>{number}</span>
          ))}
        </div>

        <div className="relative flex flex-1 items-end justify-around border-b border-slate-200">
          {/* Horizontal grid lines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-7">
            {[0, 1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="w-full border-t border-dashed border-slate-200"
              />
            ))}
          </div>

          {values.map((value, index) => (
            <div
              key={months[index]}
              className="relative z-10 flex h-full flex-1 flex-col items-center justify-end"
            >
              <div
                className={`w-8 rounded-t-md transition-all sm:w-10 ${
                  index === values.length - 1
                    ? "bg-[#27899F]"
                    : "bg-[#79B9C2]"
                }`}
                style={{
                  height: `${(value / maxValue) * chartHeight}px`,
                }}
                title={`${months[index]}: ${value}`}
              />

              <span className="absolute -bottom-7 text-xs text-slate-500">
                {months[index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ================= DONUT CHART =================

function StudentDistribution() {
  const total = distribution.reduce((sum, item) => sum + item.value, 0);
  const circumference = 2 * Math.PI * 48;

  let accumulated = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="#E8EFF0"
            strokeWidth="13"
          />

          {distribution.map((item) => {
            const percentage = item.value / total;
            const dash = percentage * circumference;
            const offset = accumulated;

            accumulated += dash;

            return (
              <circle
                key={item.name}
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke={item.color}
                strokeWidth="13"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offset}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-slate-800">
            {total.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-slate-500">Total students</span>
        </div>
      </div>

      <div className="w-full space-y-4">
        {distribution.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-600">{item.name}</span>
            </div>

            <span className="font-semibold text-slate-800">
              {item.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ================= BRANCH TABLE =================

function BranchOverview() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="font-semibold text-slate-800">
            Branch Overview
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Operations and performance across your branches
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          Manage Branches
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-600">
            <tr>
              {[
                "Branch Name",
                "Branch Code",
                "Branch Manager",
                "Total Students",
                "Total Employees",
                "Monthly Revenue",
                "Status",
                "Actions",
              ].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {branches.map((branch) => (
              <tr
                key={branch.code}
                className="transition hover:bg-slate-50"
              >
                <td className="px-4 py-4 font-semibold text-slate-800">
                  {branch.name}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {branch.code}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {branch.manager}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {branch.students.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {branch.employees}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {branch.revenue}
                </td>

                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    {branch.status}
                  </span>
                </td>

                <td className="px-4 py-4 text-center">
                  <button
                    className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
                    aria-label={`Actions for ${branch.name}`}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ================= MAIN OVERVIEW =================

const Overview = () => {
  const [activeTab, setActiveTab] = useState("Admissions");
  const [period, setPeriod] = useState("Last 6 months");

  const tabs = [
    "Admissions",
    "Revenue",
    "Enrollments",
    "Courses",
    "Performance",
  ];

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-5">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Building2 size={16} />
          <span>Workspace</span>
          <span>/</span>
          <span className="font-semibold text-slate-800">
            Overview
          </span>
        </div>

        {/* WELCOME BANNER */}
        <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#12394D] via-[#17576B] to-[#27899F] px-6 py-7 text-white sm:px-8">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-200">
                <CalendarDays size={16} />
                {today}
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome back, Super Admin!
              </h1>

              <p className="mt-2 text-sm text-slate-200">
                Here's what's happening across Nettech India Institute today.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-[#102F43]/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#102F43]">
              <Download size={16} />
              View Reports
            </button>
          </div>

          {/* Decorative background */}
          <Building2
            className="absolute -bottom-8 right-36 h-40 w-40 text-white opacity-[0.08]"
            strokeWidth={0.7}
          />
          <TrendingUp
            className="absolute right-8 top-5 h-28 w-28 text-white opacity-[0.08]"
            strokeWidth={0.7}
          />
        </section>

        {/* INSTITUTE SNAPSHOT */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Institute Snapshot
              </h2>
              <p className="text-sm text-slate-500">
                Key metrics at a glance
              </p>
            </div>

            <button className="rounded-full border border-[#CDE3E5] bg-[#EAF5F5] px-4 py-2 text-xs font-semibold text-[#287D8E]">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#27899F]" />
              All Branches
              <ChevronDown className="ml-2 inline-block" size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        {/* ANALYTICS + STUDENT DISTRIBUTION */}
        <section className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.55fr_1fr]">

          {/* INSTITUTE ANALYTICS */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800">
                  Institute Analytics
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Track admissions, revenue and enrollment
                </p>
              </div>

              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-[#27899F]"
              >
                <option>Last 6 months</option>
                <option>Last 12 months</option>
                <option>This year</option>
              </select>
            </div>

            {/* TABS */}
            <div className="mt-5 flex gap-1 overflow-x-auto border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold transition ${
                    activeTab === tab
                      ? "border-[#27899F] bg-[#EDF7F7] text-[#287D8E]"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <AnalyticsChart activeTab={activeTab} />
          </div>

          {/* STUDENT DISTRIBUTION */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="font-bold text-slate-800">
              Student Distribution
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Student enrollment by branch
            </p>

            <div className="mt-6">
              <StudentDistribution />
            </div>
          </div>
        </section>

        {/* BRANCH OVERVIEW */}
        <BranchOverview />

        {/* FOOTER */}
        <p className="pb-2 text-xs text-slate-500">
          Nettech India Institute · Sample data · Changes last for this session only
        </p>
      </div>
    </div>
  );
}


export default Overview;
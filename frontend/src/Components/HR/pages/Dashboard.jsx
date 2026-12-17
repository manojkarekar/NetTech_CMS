
import { useState } from "react";
import {
  Users,
  Check,
  BriefcaseBusiness,
  FileText,
  CalendarDays,
  Clock3,
  Plus,
  ArrowRight,
  ArrowUpRight,
  Download,
  ChevronDown,
  GraduationCap,
  ClipboardCheck,
  Calendar,
  UserRound,
  TrendingUp,
} from "lucide-react";

// HR Overview page: summary cards, analytics charts and latest activity tables.
const Overview = () => {
  const [period, setPeriod] = useState("Last 6 months");

  const stats = [
    {
      title: "Total Employees",
      value: "186",
      note: "Across 4 branches",
      icon: Users,
      color: "bg-[#e9f5f5] text-[#27879b]",
    },
    {
      title: "Active Employees",
      value: "172",
      note: "92.5% active",
      icon: Check,
      color: "bg-[#eaf5ef] text-[#4c9473]",
    },
    {
      title: "Job Openings",
      value: "12",
      note: "5 high priority",
      icon: BriefcaseBusiness,
      color: "bg-[#f1effa] text-[#7968b7]",
    },
    {
      title: "Total Candidates",
      value: "84",
      note: "+16 this week",
      icon: FileText,
      color: "bg-[#e8f5f8] text-[#27879b]",
    },
    {
      title: "Interviews Scheduled",
      value: "16",
      note: "7 this week",
      icon: CalendarDays,
      color: "bg-[#fff4e4] text-[#c28a38]",
    },
    {
      title: "Pending Leave Requests",
      value: "8",
      note: "Needs review",
      icon: Clock3,
      color: "bg-[#fbecee] text-[#c36c70]",
    },
  ];

  const quickActions = [
    {
      title: "Create job opening",
      icon: Plus,
    },
    {
      title: "Add candidate",
      icon: UserRound,
    },
    {
      title: "Schedule interview",
      icon: Calendar,
    },
    {
      title: "Add employee",
      icon: GraduationCap,
    },
  ];

  const recruitment = [
    { name: "Applied", count: 84, percentage: 100 },
    { name: "Screened", count: 61, percentage: 72 },
    { name: "Interview", count: 39, percentage: 46 },
    { name: "Offered", count: 24, percentage: 28 },
  ];

  const hiringTrends = [
    { month: "Jan", value: 45 },
    { month: "Feb", value: 65 },
    { month: "Mar", value: 50 },
    { month: "Apr", value: 82 },
    { month: "May", value: 61 },
    { month: "Jun", value: 100 },
  ];

  const departments = [
    { name: "Training", percentage: 38, color: "#27899f" },
    { name: "Sales", percentage: 24, color: "#183e57" },
    { name: "Operations", percentage: 20, color: "#7969b8" },
    { name: "Support", percentage: 18, color: "#e5a448" },
  ];

  const attendance = [
    { day: "Mon", value: 91 },
    { day: "Tue", value: 94 },
    { day: "Wed", value: 92 },
    { day: "Thu", value: 87 },
    { day: "Fri", value: 93 },
    { day: "Sat", value: 76 },
  ];

  const leaveStats = [
    { name: "Casual", value: 85 },
    { name: "Sick", value: 58 },
    { name: "Earned", value: 38 },
    { name: "Unpaid", value: 24 },
  ];

  const recentCandidates = [
    ["Aarav Kulkarni", "Cloud Trainer", "Interview", "Today"],
    ["Isha Verma", "Counsellor", "Screening", "Today"],
    ["Rohan Bose", "HR Executive", "Assessment", "Yesterday"],
    ["Tanya Singh", "Data Trainer", "Shortlisted", "Yesterday"],
  ];

  const upcomingInterviews = [
    ["Aarav Kulkarni", "Cloud Trainer", "26 Jun · 11:00", "S. Iyer"],
    ["Tanya Singh", "Data Trainer", "26 Jun · 2:30", "A. Rao"],
    ["Isha Verma", "Counsellor", "27 Jun · 10:00", "P. Shah"],
  ];

  const recentJoining = [
    ["Siddharth Jain", "Training", "Andheri", "24 Jun"],
    ["Maya Das", "Sales", "Dadar", "20 Jun"],
    ["Ravi Pillai", "Operations", "Thane", "18 Jun"],
  ];

  const pendingLeaves = [
    ["Neel Shah", "Casual", "27–28 Jun", "Pending"],
    ["Pooja Nair", "Sick", "26 Jun", "Review"],
    ["Kabir Rao", "Earned", "1–5 Jul", "Pending"],
  ];

  // Reusable analytics card heading.
  const AnalyticsHeader = ({ title }) => (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-[15px] font-medium text-[#344b58]">
          {title}
        </h3>
        <p className="mt-1 text-[11px] text-[#9aa5aa]">
          Updated today
        </p>
      </div>

      <div className="relative">
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="appearance-none rounded-lg border border-[#e5eaec] bg-white py-2 pl-3 pr-8 text-[11px] text-[#78858b] outline-none"
        >
          <option>Last 6 months</option>
          <option>Last 3 months</option>
          <option>Last 12 months</option>
        </select>
        <ChevronDown
          size={13}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#879399]"
        />
      </div>
    </div>
  );

  // Reusable table for recent dashboard activities.
  const ActivityTable = ({
    title,
    subtitle,
    headers,
    rows,
    statusColumn = -1,
  }) => (
    <div className="overflow-hidden rounded-2xl border border-[#e6ebed] bg-white shadow-[0_2px_8px_rgba(25,55,70,0.025)]">
      <div className="flex items-center justify-between gap-3 px-5 py-5">
        <div>
          <h3 className="text-[15px] font-medium text-[#344b58]">
            {title}
          </h3>
          <p className="mt-1 text-[11px] text-[#9aa5aa]">
            {subtitle}
          </p>
        </div>

        <button className="flex items-center gap-2 text-[11px] font-medium text-[#32889b] hover:text-[#17415a]">
          View all
          <ArrowRight size={15} />
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead>
            <tr className="border-y border-[#edf0f1] bg-[#f8fafb]">
              {headers.map((header) => (
                <th
                  key={header}
                  className="whitespace-nowrap px-4 py-3 text-[9px] font-semibold uppercase tracking-wide text-[#9ba5aa]"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className="border-b border-[#edf0f1] last:border-0 hover:bg-[#fbfcfc]"
              >
                {row.map((value, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="whitespace-nowrap px-4 py-4 text-[11px] text-[#7b898f]"
                  >
                    {cellIndex === 0 ? (
                      <span className="font-medium text-[#344b58]">
                        {value}
                      </span>
                    ) : cellIndex === statusColumn ? (
                      <span
                        className={`rounded-md px-2 py-1 text-[10px] ${
                          value === "Pending" || value === "Review"
                            ? "bg-[#fff3df] text-[#b48a4d]"
                            : "bg-[#edf4f2] text-[#688e80]"
                        }`}
                      >
                        {value}
                      </span>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-[10px] text-[#a0aaae]">
          Showing {rows.length} entries
        </p>

        <div className="flex items-center gap-1">
          <button className="rounded-md border border-[#e8edef] px-2 py-1 text-[10px] text-[#9ba5aa]">
            ‹
          </button>
          <button className="rounded-md bg-[#193f57] px-3 py-1 text-[10px] text-white">
            1
          </button>
          <button className="rounded-md border border-[#e8edef] px-2 py-1 text-[10px] text-[#7b898f]">
            2
          </button>
          <button className="rounded-md border border-[#e8edef] px-2 py-1 text-[10px] text-[#9ba5aa]">
            ›
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-full bg-[#f4f8f9] px-5 py-7 sm:px-7 lg:px-9">

      {/* Dashboard heading */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#27899f]" />
            <span className="text-[10px] font-bold tracking-[1.2px] text-[#32889b]">
              HR MANAGER
            </span>
          </div>

          <h1 className="text-[27px] font-semibold tracking-tight text-[#193f57] sm:text-[32px]">
            HR dashboard
          </h1>

          <p className="mt-2 text-[12px] text-[#89969c]">
            Run hiring, employee operations, attendance and leave management.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#e6ebed] bg-white px-4 py-3 text-[11px] text-[#718087]">
            <CalendarDays size={17} />
            25 Jun 2025
          </div>

          <button className="flex items-center gap-2 rounded-lg bg-[#193f57] px-5 py-3 text-[11px] font-semibold text-white transition hover:bg-[#245c76]">
            <Plus size={17} />
            New action
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex min-h-[168px] flex-col justify-between rounded-2xl border border-[#e6ebed] bg-white p-5 shadow-[0_2px_8px_rgba(25,55,70,0.025)]"
            >
              <div className="flex items-start justify-between">
                <p className="text-[12px] text-[#7e8b90]">
                  {item.title}
                </p>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <div>
                <h2 className="text-[28px] font-semibold text-[#193f57]">
                  {item.value}
                </h2>
                <p className="mt-3 text-[10px] text-[#9ba5aa]">
                  {item.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <section className="mb-10">
        <div className="mb-4">
          <h2 className="text-[18px] font-medium text-[#344b58]">
            Quick actions
          </h2>
          <p className="mt-1 text-[11px] text-[#9aa5aa]">
            Frequently used tools
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#e6ebed] bg-white px-4 py-4 text-left transition hover:border-[#80b7c3] hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#eaf5f6] p-2.5 text-[#32899e]">
                    <Icon size={20} />
                  </div>
                  <span className="text-[11px] font-medium text-[#425762]">
                    {action.title}
                  </span>
                </div>

                <ArrowRight size={15} className="text-[#9ba6aa]" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Analytics section */}
      <section className="mb-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-medium text-[#344b58]">
              Analytics overview
            </h2>
            <p className="mt-1 text-[11px] text-[#9aa5aa]">
              Key trends and performance indicators
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-lg border border-[#e6ebed] bg-white px-4 py-3 text-[11px] text-[#718087] hover:bg-[#f9fbfb]">
            <Download size={16} />
            Export report
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

          {/* Recruitment pipeline */}
          <div className="min-h-[310px] rounded-2xl border border-[#e6ebed] bg-white p-5 sm:p-6">
            <AnalyticsHeader title="Recruitment Pipeline" />

            <div className="mt-8 space-y-5">
              {recruitment.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between text-[10px]">
                    <span className="text-[#839096]">
                      {item.name} · {item.count}
                    </span>
                    <span className="font-semibold text-[#294c60]">
                      {item.percentage}%
                    </span>
                  </div>

                  <div className="h-[8px] overflow-hidden rounded-full bg-[#edf1f2]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#193f57] to-[#3294a8]"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly hiring trends */}
          <div className="min-h-[310px] rounded-2xl border border-[#e6ebed] bg-white p-5 sm:p-6">
            <AnalyticsHeader title="Monthly Hiring Trends" />

            <div className="mt-7">
              <svg
                viewBox="0 0 500 190"
                className="h-[190px] w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="hiringGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3195aa" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3195aa" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[35, 80, 125].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="500"
                    y2={y}
                    stroke="#edf1f2"
                    strokeWidth="1"
                  />
                ))}

                <path
                  d="M 0 115 L 100 85 L 200 108 L 300 62 L 400 94 L 500 38 L 500 160 L 0 160 Z"
                  fill="url(#hiringGradient)"
                />

                <polyline
                  points="0,115 100,85 200,108 300,62 400,94 500,38"
                  fill="none"
                  stroke="#328da2"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />

                {hiringTrends.map((item, index) => {
                  const x = index * 100;
                  const y = 160 - item.value * 1.22;

                  return (
                    <circle
                      key={item.month}
                      cx={x}
                      cy={y}
                      r="6"
                      fill="white"
                      stroke="#328da2"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>

              <div className="flex justify-between text-[10px] text-[#9aa5aa]">
                {hiringTrends.map((item) => (
                  <span key={item.month}>{item.month}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Employees by department */}
          <div className="min-h-[310px] rounded-2xl border border-[#e6ebed] bg-white p-5 sm:p-6">
            <AnalyticsHeader title="Employees By Department" />

            <div className="mt-7 flex flex-wrap items-center justify-center gap-7">
              <div
                className="relative flex h-[185px] w-[185px] shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(
                    #27899f 0% 38%,
                    #183e57 38% 62%,
                    #7969b8 62% 82%,
                    #e5a448 82% 100%
                  )`,
                }}
              >
                <div className="flex h-[105px] w-[105px] flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-[23px] font-semibold text-[#193f57]">
                    100
                  </span>
                  <span className="text-[10px] text-[#9aa5aa]">
                    Total
                  </span>
                </div>
              </div>

              <div className="min-w-[170px] flex-1 space-y-4">
                {departments.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-[9px] w-[9px] rounded-sm"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[10px] text-[#89959a]">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-[10px] font-semibold text-[#536871]">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Employee attendance */}
          <div className="min-h-[310px] rounded-2xl border border-[#e6ebed] bg-white p-5 sm:p-6">
            <AnalyticsHeader title="Employee Attendance" />

            <div className="mt-8 flex h-[190px] items-end justify-between gap-4 border-b border-[#edf1f2] px-2">
              {attendance.map((item, index) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div
                    className={`w-full max-w-[34px] rounded-t-md ${
                      index === 5 ? "bg-[#3293a7]" : "bg-[#294c63]"
                    }`}
                    style={{ height: `${item.value}%` }}
                    title={`${item.value}%`}
                  />

                  <span className="text-[10px] text-[#9aa5aa]">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Leave statistics */}
          <div className="min-h-[280px] rounded-2xl border border-[#e6ebed] bg-white p-5 sm:p-6">
            <AnalyticsHeader title="Leave Statistics" />

            <div className="mt-8 flex h-[190px] items-end justify-between gap-5 border-b border-[#edf1f2] px-2">
              {leaveStats.map((item, index) => (
                <div
                  key={item.name}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div
                    className={`w-full max-w-[35px] rounded-t-md ${
                      index === 3 ? "bg-[#3293a7]" : "bg-[#294c63]"
                    }`}
                    style={{ height: `${item.value}%` }}
                  />

                  <span className="whitespace-nowrap text-[9px] text-[#9aa5aa]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Latest updates */}
      <section className="mb-8">
        <div className="mb-5">
          <h2 className="text-[18px] font-medium text-[#344b58]">
            Latest updates
          </h2>
          <p className="mt-1 text-[11px] text-[#9aa5aa]">
            Recent activity across your workspace
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <ActivityTable
            title="Recent Candidates"
            subtitle="4 latest records"
            headers={["Candidate", "Position", "Stage", "Applied"]}
            rows={recentCandidates}
            statusColumn={-1}
          />

          <ActivityTable
            title="Upcoming Interviews"
            subtitle="3 latest records"
            headers={["Candidate", "Position", "Date & Time", "Panel"]}
            rows={upcomingInterviews}
          />

          <ActivityTable
            title="Recent Employee Joining"
            subtitle="3 latest records"
            headers={["Employee", "Department", "Branch", "Joined"]}
            rows={recentJoining}
          />

          <ActivityTable
            title="Pending Leave Requests"
            subtitle="3 latest records"
            headers={["Employee", "Leave Type", "Dates", "Status"]}
            rows={pendingLeaves}
            statusColumn={3}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e6ebed] py-5 text-[10px] text-[#a0aaae]">
        <p>© 2025 Nettech India · Institute Management System</p>
        <p>Secure workspace</p>
      </footer>

    </div>
  );
};

export default Overview;

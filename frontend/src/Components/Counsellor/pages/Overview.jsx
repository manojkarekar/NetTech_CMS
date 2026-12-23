
import {
  Users,
  UserPlus,
  PhoneCall,
  CalendarDays,
  TrendingUp,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  MoreHorizontal,
  Plus,
  FileText,
  Headphones,
  GraduationCap,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Download,
} from "lucide-react";

// Sample dashboard statistics
const stats = [
  {
    title: "Total Leads",
    value: "1,248",
    change: "+12.5%",
    description: "Compared to last month",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
    positive: true,
  },
  {
    title: "New Enquiries",
    value: "186",
    change: "+8.2%",
    description: "Compared to last month",
    icon: UserPlus,
    color: "bg-purple-50 text-purple-600",
    positive: true,
  },
  {
    title: "Follow-ups",
    value: "42",
    change: "-4.3%",
    description: "Compared to last month",
    icon: PhoneCall,
    color: "bg-orange-50 text-orange-600",
    positive: false,
  },
  {
    title: "Today's Meetings",
    value: "08",
    change: "+2",
    description: "Compared to yesterday",
    icon: CalendarDays,
    color: "bg-teal-50 text-teal-600",
    positive: true,
  },
  {
    title: "Conversions",
    value: "96",
    change: "+15.8%",
    description: "Compared to last month",
    icon: Target,
    color: "bg-green-50 text-green-600",
    positive: true,
  },
  {
    title: "Conversion Rate",
    value: "24.8%",
    change: "+3.2%",
    description: "Compared to last month",
    icon: TrendingUp,
    color: "bg-pink-50 text-pink-600",
    positive: true,
  },
];

// Monthly lead performance
const monthlyData = [
  { month: "Jan", leads: 65, conversions: 35 },
  { month: "Feb", leads: 78, conversions: 42 },
  { month: "Mar", leads: 58, conversions: 30 },
  { month: "Apr", leads: 90, conversions: 52 },
  { month: "May", leads: 72, conversions: 43 },
  { month: "Jun", leads: 105, conversions: 65 },
  { month: "Jul", leads: 88, conversions: 55 },
  { month: "Aug", leads: 115, conversions: 72 },
  { month: "Sep", leads: 95, conversions: 60 },
  { month: "Oct", leads: 125, conversions: 82 },
  { month: "Nov", leads: 108, conversions: 75 },
  { month: "Dec", leads: 140, conversions: 96 },
];

// Lead sources
const leadSources = [
  { name: "Website", value: 42, color: "bg-teal-500" },
  { name: "Social Media", value: 28, color: "bg-blue-500" },
  { name: "Walk-in", value: 18, color: "bg-purple-500" },
  { name: "Referral", value: 12, color: "bg-orange-400" },
];

// Recent enquiries
const enquiries = [
  {
    name: "Aarav Sharma",
    course: "Full Stack Development",
    source: "Website",
    status: "New",
    initials: "AS",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Priya Patel",
    course: "Data Science",
    source: "Referral",
    status: "Contacted",
    initials: "PP",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Rahul Verma",
    course: "Python Development",
    source: "Social Media",
    status: "Interested",
    initials: "RV",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Sneha Gupta",
    course: "UI/UX Design",
    source: "Walk-in",
    status: "Follow-up",
    initials: "SG",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Aditya Joshi",
    course: "Digital Marketing",
    source: "Website",
    status: "Converted",
    initials: "AJ",
    color: "bg-green-100 text-green-700",
  },
];

// Upcoming follow-ups
const followUps = [
  {
    name: "Priya Patel",
    course: "Data Science",
    time: "10:30 AM",
    type: "Phone Call",
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Rahul Verma",
    course: "Python Development",
    time: "11:45 AM",
    type: "Meeting",
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Sneha Gupta",
    course: "UI/UX Design",
    time: "02:00 PM",
    type: "Phone Call",
    color: "bg-orange-100 text-orange-600",
  },
  {
    name: "Aarav Sharma",
    course: "Full Stack Development",
    time: "04:15 PM",
    type: "Meeting",
    color: "bg-teal-100 text-teal-600",
  },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-700",
  Contacted: "bg-purple-50 text-purple-700",
  Interested: "bg-teal-50 text-teal-700",
  "Follow-up": "bg-orange-50 text-orange-700",
  Converted: "bg-green-50 text-green-700",
};

const Overview = () => {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-7">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#102d46] via-[#12445a] to-[#087f83] p-6 text-white shadow-sm sm:p-8">
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-teal-200">
                {today}
              </p>

              <h1 className="text-2xl font-bold sm:text-3xl">
                Welcome back, Vikram! 👋
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                Here's what's happening with your leads today.
                Keep up the great work and turn more enquiries into admissions.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#123b50] transition hover:bg-teal-50">
                  <Plus size={17} />
                  Add New Lead
                </button>

                <button className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20">
                  <CalendarDays size={17} />
                  Schedule Follow-up
                </button>
              </div>
            </div>

            <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:flex">
              <GraduationCap size={70} strokeWidth={1.3} className="text-teal-100" />
            </div>
          </div>

          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-28 right-40 h-64 w-64 rounded-full border-[35px] border-white/5" />
        </section>

        {/* Statistics */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Performance Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your counselling performance at a glance
              </p>
            </div>

            <button className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 sm:flex">
              <Download size={15} />
              Export
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold text-slate-800">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={22} />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        stat.positive ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {stat.positive ? (
                        <ArrowUpRight size={15} />
                      ) : (
                        <ArrowDownRight size={15} />
                      )}
                      {stat.change}
                    </span>

                    <span className="text-xs text-slate-400">
                      {stat.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Analytics */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

          {/* Lead Performance Chart */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-800">
                  Lead Performance
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Monthly leads and conversions
                </p>
              </div>

              <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
                This Year
                <ChevronRight size={14} className="rotate-90" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0d9488]" />
                Total Leads
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6]" />
                Conversions
              </span>
            </div>

            <div className="mt-6 overflow-x-auto">
              <div className="min-w-[550px]">
                <div className="relative h-64">
                  {/* Chart grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[150, 100, 50, 0].map((value) => (
                      <div
                        key={value}
                        className="flex items-center gap-3"
                      >
                        <span className="w-6 text-right text-[10px] text-slate-400">
                          {value}
                        </span>
                        <div className="flex-1 border-t border-dashed border-slate-100" />
                      </div>
                    ))}
                  </div>

                  {/* Bar chart */}
                  <div className="absolute inset-0 ml-9 flex items-end justify-around gap-2 pb-1">
                    {monthlyData.map((item) => (
                      <div
                        key={item.month}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                      >
                        <div className="flex h-[90%] w-full items-end justify-center gap-1">
                          <div
                            className="w-3 rounded-t-sm bg-[#0d9488] transition hover:bg-teal-700 sm:w-4"
                            style={{
                              height: `${(item.leads / 150) * 100}%`,
                            }}
                            title={`Leads: ${item.leads}`}
                          />

                          <div
                            className="w-3 rounded-t-sm bg-[#3b82f6] transition hover:bg-blue-700 sm:w-4"
                            style={{
                              height: `${(item.conversions / 150) * 100}%`,
                            }}
                            title={`Conversions: ${item.conversions}`}
                          />
                        </div>

                        <span className="text-[10px] text-slate-400">
                          {item.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lead Sources */}
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div>
              <h2 className="font-bold text-slate-800">
                Lead Sources
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Where your enquiries come from
              </p>
            </div>

            <div className="mt-7 flex justify-center">
              <div
                className="relative flex h-44 w-44 items-center justify-center rounded-full"
                style={{
                  background:
                    "conic-gradient(#14b8a6 0% 42%, #3b82f6 42% 70%, #a855f7 70% 88%, #fb923c 88% 100%)",
                }}
              >
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-bold text-slate-800">
                    100%
                  </span>
                  <span className="text-xs text-slate-400">
                    Total Leads
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {leadSources.map((source) => (
                <div key={source.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-slate-600">
                      <span className={`h-2.5 w-2.5 rounded-full ${source.color}`} />
                      {source.name}
                    </span>

                    <span className="text-sm font-semibold text-slate-700">
                      {source.value}%
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${source.color}`}
                      style={{ width: `${source.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Enquiries and Follow-ups */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

          {/* Recent Enquiries */}
          <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-800">
                  Recent Enquiries
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Latest student enquiries
                </p>
              </div>

              <button className="flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700">
                View All
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50">
                  <tr className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Course</th>
                    <th className="px-5 py-3">Source</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {enquiries.map((enquiry) => (
                    <tr
                      key={enquiry.name}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${enquiry.color}`}
                          >
                            {enquiry.initials}
                          </div>

                          <span className="whitespace-nowrap text-sm font-semibold text-slate-700">
                            {enquiry.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {enquiry.course}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {enquiry.source}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[enquiry.status]}`}
                        >
                          {enquiry.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          aria-label={`More options for ${enquiry.name}`}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Upcoming Follow-ups */}
          <div className="rounded-xl border border-slate-100 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-800">
                  Upcoming Follow-ups
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your scheduled activities
                </p>
              </div>

              <button className="rounded-lg bg-teal-50 p-2 text-teal-600 hover:bg-teal-100">
                <Plus size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {followUps.map((followUp, index) => (
                <div key={followUp.name} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`rounded-lg p-2 ${followUp.color}`}
                    >
                      {followUp.type === "Meeting" ? (
                        <CalendarDays size={17} />
                      ) : (
                        <PhoneCall size={17} />
                      )}
                    </div>

                    {index !== followUps.length - 1 && (
                      <div className="mt-2 h-8 border-l border-dashed border-slate-200" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-slate-700">
                        {followUp.name}
                      </h3>

                      <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock size={12} />
                        {followUp.time}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-xs text-slate-400">
                      {followUp.course}
                    </p>

                    <p className="mt-1 text-xs font-medium text-teal-600">
                      {followUp.type}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 p-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-50 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-teal-50 hover:text-teal-700">
                View All Follow-ups
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom Information */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
              <CheckCircle2 size={24} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Keep your leads updated
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Update enquiry statuses regularly to track your progress.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FileText size={24} />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Counsellor Resources
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Stay organised with your enquiries and student information.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Overview;

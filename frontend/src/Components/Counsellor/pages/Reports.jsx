
import { useState } from "react";
import {
  Download,
  CalendarDays,
  Users,
  GraduationCap,
  Target,
  TrendingUp,
  BarChart3,
  PieChart,
  FileText,
} from "lucide-react";

function Reports() {
  const [period, setPeriod] = useState("This Month");

  const stats = [
    {
      title: "Total Leads",
      value: "1,248",
      change: "+12.5%",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Enquiries",
      value: "864",
      change: "+8.2%",
      icon: FileText,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Admissions",
      value: "326",
      change: "+15.3%",
      icon: GraduationCap,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Conversion Rate",
      value: "26.1%",
      change: "+4.8%",
      icon: Target,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const monthlyData = [
    { month: "Jan", leads: 45, admissions: 22 },
    { month: "Feb", leads: 60, admissions: 30 },
    { month: "Mar", leads: 52, admissions: 28 },
    { month: "Apr", leads: 75, admissions: 40 },
    { month: "May", leads: 65, admissions: 35 },
    { month: "Jun", leads: 90, admissions: 55 },
  ];

  const sources = [
    { name: "Website", value: 40, color: "bg-teal-500" },
    { name: "Social Media", value: 25, color: "bg-blue-500" },
    { name: "Walk-in", value: 20, color: "bg-purple-500" },
    { name: "Referral", value: 15, color: "bg-orange-500" },
  ];

  const courses = [
    { name: "B.Tech", enquiries: 180, admissions: 75 },
    { name: "MBA", enquiries: 145, admissions: 62 },
    { name: "BCA", enquiries: 120, admissions: 48 },
    { name: "MCA", enquiries: 95, admissions: 38 },
    { name: "BBA", enquiries: 80, admissions: 32 },
  ];

  const reportRows = [
    { name: "Vikram Desai", leads: 145, enquiries: 98, admissions: 42, rate: "28.9%" },
    { name: "Priya Sharma", leads: 132, enquiries: 91, admissions: 38, rate: "28.7%" },
    { name: "Rahul Mehta", leads: 118, enquiries: 85, admissions: 31, rate: "26.3%" },
    { name: "Sneha Patel", leads: 105, enquiries: 76, admissions: 29, rate: "27.6%" },
  ];

  const exportCSV = () => {
    const rows = [
      ["Counsellor", "Leads", "Enquiries", "Admissions", "Conversion Rate"],
      ...reportRows.map((row) => [
        row.name,
        row.leads,
        row.enquiries,
        row.admissions,
        row.rate,
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "counsellor-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f3f7f8] p-4 sm:p-6">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track counselling activities and admission performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm outline-none"
          >
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg bg-[#087f83] px-4 py-2 text-sm font-medium text-white hover:bg-[#06696c]"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${item.color}`}>
                  <Icon size={22} />
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                  <TrendingUp size={14} />
                  {item.change}
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-500">{item.title}</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Monthly Performance
              </h2>
              <p className="text-xs text-slate-500">
                Leads and admissions overview
              </p>
            </div>
            <BarChart3 className="text-[#087f83]" size={22} />
          </div>

          <div className="flex h-56 items-end justify-around gap-3 border-b border-slate-200 px-2">
            {monthlyData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div className="flex h-48 w-full items-end justify-center gap-1">
                  <div
                    title={`Leads: ${item.leads}`}
                    className="w-3/12 rounded-t bg-teal-500 sm:w-5/12"
                    style={{ height: `${(item.leads / 100) * 100}%` }}
                  />
                  <div
                    title={`Admissions: ${item.admissions}`}
                    className="w-3/12 rounded-t bg-blue-500 sm:w-5/12"
                    style={{ height: `${(item.admissions / 100) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500">{item.month}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-center gap-5 text-xs text-slate-600">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-teal-500" />
              Leads
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-blue-500" />
              Admissions
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Lead Source Breakdown
              </h2>
              <p className="text-xs text-slate-500">
                Enquiries received from different sources
              </p>
            </div>
            <PieChart className="text-[#087f83]" size={22} />
          </div>

          <div className="space-y-5">
            {sources.map((source) => (
              <div key={source.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {source.name}
                  </span>
                  <span className="text-slate-500">{source.value}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${source.color}`}
                    style={{ width: `${source.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
        <h2 className="mb-1 font-semibold text-slate-800">
          Course-wise Performance
        </h2>
        <p className="mb-5 text-xs text-slate-500">
          Enquiries compared with successful admissions
        </p>

        <div className="space-y-5">
          {courses.map((course) => (
            <div key={course.name}>
              <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                <span className="font-medium text-slate-700">
                  {course.name}
                </span>
                <span className="text-slate-500">
                  {course.admissions} admissions / {course.enquiries} enquiries
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#087f83]"
                  style={{
                    width: `${(course.admissions / course.enquiries) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Counsellor Performance Report
            </h2>
            <p className="text-xs text-slate-500">
              Performance summary for {period.toLowerCase()}
            </p>
          </div>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 text-sm font-medium text-[#087f83]"
          >
            <Download size={16} />
            Download report
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Counsellor</th>
                <th className="px-5 py-4">Leads</th>
                <th className="px-5 py-4">Enquiries</th>
                <th className="px-5 py-4">Admissions</th>
                <th className="px-5 py-4">Conversion Rate</th>
              </tr>
            </thead>
            <tbody>
              {reportRows.map((row) => (
                <tr key={row.name} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {row.name}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{row.leads}</td>
                  <td className="px-5 py-4 text-slate-600">{row.enquiries}</td>
                  <td className="px-5 py-4 text-slate-600">{row.admissions}</td>
                  <td className="px-5 py-4 font-semibold text-green-600">
                    {row.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;

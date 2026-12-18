
import React, { useState } from "react";

const Attendance = () => {
  const [period, setPeriod] = useState("6");

  const attendanceData = [
    { month: "Nov", present: 20, absent: 0, rate: 100 },
    { month: "Oct", present: 20, absent: 0, rate: 100 },
    { month: "Sept", present: 18, absent: 2, rate: 90 },
    { month: "Aug", present: 19, absent: 1, rate: 95 },
    { month: "Jul", present: 18, absent: 2, rate: 90 },
    { month: "Jun", present: 17, absent: 3, rate: 85 },
  ];

  const chartData = [...attendanceData]
    .reverse()
    .slice(-Number(period));

  const totalPresent = attendanceData.reduce(
    (sum, item) => sum + item.present,
    0
  );

  const totalAbsent = attendanceData.reduce(
    (sum, item) => sum + item.absent,
    0
  );

  const attendanceRate = Math.round(
    (totalPresent / (totalPresent + totalAbsent)) * 100
  );

  const stats = [
    {
      label: "Attendance rate",
      value: `${attendanceRate}%`,
    },
    {
      label: "Present days",
      value: totalPresent,
    },
    {
      label: "Absent days",
      value: totalAbsent,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Attendance
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your class attendance and monthly records.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.label}
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Attendance Chart */}
        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Attendance Trend
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Monthly class attendance
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-700"
            >
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
            </select>
          </div>

          {/* Chart Legend */}
          <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full bg-[#27869c]" />
            Attendance rate
          </div>

          {/* Bar Chart */}
          <div className="mt-5 flex">
            <div className="flex h-36 flex-col justify-between pb-1 pr-3 text-xs text-slate-500">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className="relative flex h-36 flex-1 items-end justify-around border-b border-slate-200">
              {[0, 25, 50, 75, 100].map((line) => (
                <div
                  key={line}
                  className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-slate-200"
                  style={{ bottom: `${line}%` }}
                />
              ))}

              {chartData.map((item, index) => (
                <div
                  key={item.month}
                  className="relative z-10 flex h-full w-8 flex-col items-center justify-end sm:w-10"
                >
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      index === chartData.length - 1
                        ? "bg-[#27869c]"
                        : "bg-[#acd5df]"
                    }`}
                    style={{ height: `${item.rate}%` }}
                  />

                  <span className="absolute -bottom-6 whitespace-nowrap text-xs text-slate-500">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Attendance Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Month
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Present days
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Absent days
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Attendance rate
                  </th>
                </tr>
              </thead>

              <tbody>
                {attendanceData.map((item) => (
                  <tr
                    key={item.month}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {item.month}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {item.present}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {item.absent}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {item.rate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>

          <p>Student portal · Demo session</p>
        </footer>
      </div>
    </div>
  );
};

export default Attendance;

import React, { useEffect, useMemo, useState } from "react";
import attendanceService from "../../../Services/attendanceService";

const Attendance = () => {
  const [period, setPeriod] = useState("6");
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await attendanceService.getMyAttendance();

      const records = Array.isArray(response)
        ? response
        : Array.isArray(response?.results)
        ? response.results
        : [];

      setAttendanceData(records);
    } catch (err) {
      console.error("Failed to load attendance:", err);
      setError(err.message || "Failed to load attendance records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  // Generate last 6 months dynamically
  const monthlyData = useMemo(() => {
    const months = [];
    const today = new Date();

    for (let i = 5; i >= 0; i--) {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - i,
        1
      );

      months.push({
        year: date.getFullYear(),
        monthIndex: date.getMonth(),
        month: date.toLocaleString("en-US", {
          month: "short",
        }),
        present: 0,
        absent: 0,
        late: 0,
        leave: 0,
        total: 0,
        rate: 0,
      });
    }

    attendanceData.forEach((record) => {
      if (!record.date) return;

      const recordDate = new Date(record.date);

      if (Number.isNaN(recordDate.getTime())) return;

      const monthData = months.find(
        (item) =>
          item.year === recordDate.getFullYear() &&
          item.monthIndex === recordDate.getMonth()
      );

      if (!monthData) return;

      const status = record.status?.toUpperCase();

      if (status === "PRESENT") {
        monthData.present++;
        monthData.total++;
      } else if (status === "LATE") {
        monthData.late++;
        monthData.total++;
      } else if (status === "ABSENT") {
        monthData.absent++;
        monthData.total++;
      } else if (status === "LEAVE") {
        monthData.leave++;
      }
    });

    months.forEach((item) => {
      const attended = item.present + item.late;

      item.rate =
        item.total > 0
          ? Math.round((attended / item.total) * 100)
          : 0;
    });

    return months;
  }, [attendanceData]);

  const chartData = monthlyData.slice(-Number(period));

  const totalPresent = attendanceData.filter(
    (item) => item.status === "PRESENT"
  ).length;

  const totalLate = attendanceData.filter(
    (item) => item.status === "LATE"
  ).length;

  const totalAbsent = attendanceData.filter(
    (item) => item.status === "ABSENT"
  ).length;

  const totalLeave = attendanceData.filter(
    (item) => item.status === "LEAVE"
  ).length;

  const totalCount = totalPresent + totalLate + totalAbsent;

  const attendanceRate =
    totalCount > 0
      ? Math.round(((totalPresent + totalLate) / totalCount) * 100)
      : 0;

  const stats = [
    {
      label: "Attendance rate",
      value: `${attendanceRate}%`,
    },
    {
      label: "Present days",
      value: totalPresent + totalLate,
    },
    {
      label: "Absent days",
      value: totalAbsent,
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "PRESENT":
        return "bg-green-100 text-green-700";

      case "ABSENT":
        return "bg-red-100 text-red-700";

      case "LATE":
        return "bg-amber-100 text-amber-700";

      case "LEAVE":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Attendance
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review your class attendance and monthly records.
            </p>
          </div>

          <button
            onClick={fetchAttendance}
            disabled={loading}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-cyan-700 border-t-transparent" />

            <p className="mt-4 text-sm text-slate-500">
              Loading attendance records...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="font-medium text-red-600">{error}</p>

            <button
              onClick={fetchAttendance}
              className="mt-4 rounded-lg bg-cyan-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-cyan-800"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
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
                      key={`${item.year}-${item.monthIndex}`}
                      className="relative z-10 flex h-full w-8 flex-col items-center justify-end sm:w-10"
                    >
                      <div
                        title={`${item.rate}%`}
                        className={`w-full rounded-t-md transition-all ${
                          index === chartData.length - 1
                            ? "bg-[#27869c]"
                            : "bg-[#acd5df]"
                        }`}
                        style={{
                          height: `${item.rate}%`,
                          minHeight: item.total > 0 ? "3px" : "0px",
                        }}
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
            <div className="mb-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-5">
                <h2 className="text-base font-bold text-slate-800">
                  Monthly Summary
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Attendance statistics for the last 6 months
                </p>
              </div>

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
                    {monthlyData.map((item) => (
                      <tr
                        key={`${item.year}-${item.monthIndex}`}
                        className="border-t border-slate-200 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                          {item.month} {item.year}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-700">
                          {item.present + item.late}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-700">
                          {item.absent}
                        </td>

                        <td className="px-5 py-4 text-sm font-medium text-slate-700">
                          {item.rate}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detailed Attendance */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-5">
                <h2 className="text-base font-bold text-slate-800">
                  Attendance History
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your recent attendance records
                </p>
              </div>

              {attendanceData.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="font-medium text-slate-700">
                    No attendance records found
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Your attendance records will appear here once they are marked.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] border-collapse text-left">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                          Date
                        </th>

                        <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                          Batch
                        </th>

                        <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                          Check In
                        </th>

                        <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                          Check Out
                        </th>

                        <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                          Status
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {[...attendanceData]
                        .sort(
                          (a, b) =>
                            new Date(b.date) - new Date(a.date)
                        )
                        .map((item) => (
                          <tr
                            key={item.id}
                            className="border-t border-slate-200 transition hover:bg-slate-50"
                          >
                            <td className="px-5 py-4 text-sm font-medium text-slate-800">
                              {formatDate(item.date)}
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-700">
                              {item.batch_name || item.batch_code || "-"}
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-700">
                              {item.check_in || "-"}
                            </td>

                            <td className="px-5 py-4 text-sm text-slate-700">
                              {item.check_out || "-"}
                            </td>

                            <td className="px-5 py-4">
                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                  item.status
                                )}`}
                              >
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Footer */}
            <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
              <p>NetTech India Institute</p>

              <p>Student Portal · Attendance</p>
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default Attendance;
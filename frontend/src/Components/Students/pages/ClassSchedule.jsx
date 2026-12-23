
import { useCallback, useEffect, useState } from "react";
import { Clock, MapPin, RefreshCw, CalendarDays } from "lucide-react";

import batchService  from "../../../Services/batchService";

const formatDate = (dateString) => {
  const date = new Date(`${dateString}T00:00:00`);

  return {
    day: date.getDate(),
    month: date.toLocaleDateString("en-IN", {
      month: "short",
    }).toUpperCase(),
    weekday: date.toLocaleDateString("en-IN", {
      weekday: "long",
    }),
  };
};

const formatTime = (time) => {
  if (!time) return "Time not assigned";

  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

const ClassSchedule = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await batchService.getMySchedule();

      const data = Array.isArray(response)
        ? response
        : response?.results || [];

      setClasses(data);
    } catch (err) {
      console.error("Failed to fetch class schedule:", err);

      setError(
        err?.message ||
          "Unable to load your class schedule. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedule();
  }, [fetchSchedule]);

  const today = new Date().toISOString().split("T")[0];

  const upcomingClasses = classes.filter(
    (item) => item.date >= today
  );

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Class Schedule
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Plan ahead with your upcoming classes.
          </p>
        </div>

        {/* Schedule Summary */}
        {!loading && !error && (
          <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e7f4f6] text-[#28677b]">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Upcoming Sessions
                  </p>

                  <h2 className="text-xl font-bold text-slate-800">
                    {upcomingClasses.length}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e7f4f6] text-[#28677b]">
                  <Clock size={22} />
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Next Class
                  </p>

                  <h2 className="text-sm font-bold text-slate-800">
                    {upcomingClasses.length > 0
                      ? formatDate(upcomingClasses[0].date).weekday
                      : "No upcoming classes"}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Card */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Upcoming Sessions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your assigned batch classes for the next 7 days.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchSchedule}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />

              Refresh
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="mt-5 space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex animate-pulse gap-4 border-b border-slate-100 py-4"
                >
                  <div className="h-12 w-12 rounded-lg bg-slate-200" />

                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-48 rounded bg-slate-200" />
                    <div className="h-3 w-32 rounded bg-slate-200" />
                    <div className="h-3 w-40 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="text-sm font-medium text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={fetchSchedule}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-800"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && upcomingClasses.length === 0 && (
            <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
              <CalendarDays
                size={45}
                className="text-slate-300"
              />

              <h3 className="mt-4 text-lg font-semibold text-slate-800">
                No Upcoming Classes
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Your upcoming classes will appear here
                when you are assigned to an active batch.
              </p>
            </div>
          )}

          {/* Classes List */}
          {!loading && !error && upcomingClasses.length > 0 && (
            <div className="mt-5">
              {upcomingClasses.map((item) => {
                const dateInfo = formatDate(item.date);

                const isToday = item.date === today;

                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 border-b border-slate-200 py-5 last:border-b-0 sm:gap-4"
                  >
                    {/* Date */}
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-[#e7f4f6] text-[#28677b]">
                      <span className="text-sm font-bold">
                        {dateInfo.day}
                      </span>

                      <span className="text-[10px] font-semibold">
                        {dateInfo.month}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-slate-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.course}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Batch: {item.batch_code}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Clock size={14} />
                          {formatTime(item.start_time)}
                          {" - "}
                          {formatTime(item.end_time)}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          {item.room}
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        Trainer: {item.trainer}
                      </p>
                    </div>

                    {/* Today Badge */}
                    {isToday && (
                      <span className="shrink-0 rounded-full bg-[#e7f4f6] px-3 py-1 text-xs font-semibold text-[#28677b]">
                        Today
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute</p>

          <p>Student Portal · Class Schedule</p>
        </footer>
      </div>
    </div>
  );
};

export default ClassSchedule;

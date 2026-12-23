
import { useCallback, useEffect, useState } from "react";
import { CalendarDays, RefreshCw, FileText, Clock, X } from "lucide-react";
import examinationService from "../../../Services/examinationService";

const Examinations = () => {
  const [examinations, setExaminations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedExam, setSelectedExam] = useState(null);

  const fetchExaminations = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await examinationService.getMyExaminations();

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.data || [];

      setExaminations(data);
    } catch (err) {
      console.error("Failed to fetch examinations:", err);
      setError(
        err?.message || "Unable to load examinations. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExaminations();
  }, [fetchExaminations]);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "—";

    const [hours, minutes] = time.split(":");

    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const isUpcoming = (exam) => exam.status === "UPCOMING";

  const getStatusStyle = (status) => {
    switch (status) {
      case "UPCOMING":
        return "bg-[#f0ebfa] text-[#74609f]";

      case "PUBLISHED":
        return "bg-[#e5f4ed] text-[#39765f]";

      case "CANCELLED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "UPCOMING":
        return "Upcoming";
      case "PUBLISHED":
        return "Published";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status;
    }
  };

  const getMarks = (exam) => {
    if (exam.status !== "PUBLISHED" || exam.obtained_marks == null) {
      return "—";
    }

    return `${exam.obtained_marks} / ${exam.max_marks}`;
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Examinations
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Check upcoming assessments and see your published marks.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchExaminations}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={fetchExaminations}
              className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
            >
              Retry
            </button>
          </div>
        )}

        {/* Examinations Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  {[
                    "Examination",
                    "Course",
                    "Date",
                    "Status",
                    "Marks",
                    "Details",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-sm font-semibold text-slate-600"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  Array.from({ length: 4 }).map((_, index) => (
                    <tr key={index} className="border-t border-slate-200">
                      {Array.from({ length: 6 }).map((_, cell) => (
                        <td key={cell} className="px-5 py-5">
                          <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : examinations.length === 0 && !error ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center">
                      <CalendarDays
                        size={36}
                        className="mx-auto mb-3 text-slate-300"
                      />

                      <h3 className="text-base font-semibold text-slate-700">
                        No examinations found
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        Your upcoming exams and published results will appear here.
                      </p>
                    </td>
                  </tr>
                ) : (
                  examinations.map((exam) => (
                    <tr
                      key={exam.id}
                      className="border-t border-slate-200 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-5 text-sm font-semibold text-slate-800">
                        {exam.title}
                      </td>

                      <td className="px-5 py-5 text-sm text-slate-700">
                        {exam.course_name || "—"}
                      </td>

                      <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-700">
                        {formatDate(exam.exam_date)}
                      </td>

                      <td className="px-5 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            exam.status
                          )}`}
                        >
                          {getStatusLabel(exam.status)}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-5 text-sm font-medium text-slate-700">
                        {getMarks(exam)}
                      </td>

                      <td className="px-5 py-5">
                        <button
                          type="button"
                          onClick={() => setSelectedExam(exam)}
                          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute · Thane Campus</p>
          <p>Student Portal</p>
        </footer>
      </div>

      {/* Examination Details Modal */}
      {selectedExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Examination Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedExam.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExam(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-cyan-700" />
                <div>
                  <p className="text-xs text-slate-500">Course</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {selectedExam.course_name || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CalendarDays size={18} className="text-cyan-700" />
                <div>
                  <p className="text-xs text-slate-500">Examination Date</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatDate(selectedExam.exam_date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={18} className="text-cyan-700" />
                <div>
                  <p className="text-xs text-slate-500">Time</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatTime(selectedExam.start_time)} -{" "}
                    {formatTime(selectedExam.end_time)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Status</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    selectedExam.status
                  )}`}
                >
                  {getStatusLabel(selectedExam.status)}
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-500">Marks</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {getMarks(selectedExam)}
                </p>
              </div>

              {selectedExam.status === "PUBLISHED" && (
                <div>
                  <p className="text-xs text-slate-500">Percentage</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {selectedExam.percentage ?? 0}%
                  </p>
                </div>
              )}

              {selectedExam.remarks && (
                <div>
                  <p className="text-xs text-slate-500">Remarks</p>
                  <p className="mt-1 text-sm text-slate-700">
                    {selectedExam.remarks}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedExam(null)}
              className="mt-6 w-full rounded-lg bg-cyan-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Examinations;

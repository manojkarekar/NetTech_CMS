import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, Users, RefreshCw } from "lucide-react";
import batchService from "../../../Services/batchService";

const Batches = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBatches = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await batchService.getMyBatches();

      const data = Array.isArray(response)
        ? response
        : response?.results || [];

      const formattedBatches = data.map((item) => {
        const batch = item.batch || item;

        return {
          id: item.id || batch.id,
          code: batch.code || "N/A",
          course: batch.course_name || "Course not assigned",
          trainer: batch.trainer || "Trainer not assigned",
          timing: batch.timing || "Timing not assigned",
          mode:
            batch.mode === "ONLINE"
              ? "Online"
              : batch.mode === "ON_CAMPUS"
              ? "On campus"
              : batch.mode || "Not assigned",
          branch: batch.branch_name || "Not assigned",
        };
      });

      setBatches(formattedBatches);
    } catch (err) {
      console.error("Failed to fetch batches:", err);
      setError(
        err?.message || "Unable to load your batches. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBatches();
  }, [fetchBatches]);

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            My Batches
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Find your batch codes, trainers and regular class timings.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="h-5 w-28 rounded bg-slate-200" />
                <div className="mt-5 h-4 w-48 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-36 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-40 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600">{error}</p>

            <button
              type="button"
              onClick={fetchBatches}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800"
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && batches.length === 0 && (
          <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <Users size={42} className="text-slate-300" />

            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              No Batches Assigned
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your assigned batches will appear here.
            </p>
          </div>
        )}

        {/* Batch Table */}
        {!loading && !error && batches.length > 0 && (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] border-collapse text-left">
                <thead className="bg-slate-50">
                  <tr>
                    {[
                      "Batch",
                      "Course",
                      "Trainer",
                      "Regular timing",
                      "Mode",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-5 py-3 text-sm font-semibold text-slate-600"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {batches.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t border-slate-200 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                        {item.code}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {item.course}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {item.trainer}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {item.timing}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex whitespace-nowrap rounded-full bg-[#e5f4f7] px-3 py-1 text-xs font-semibold text-[#28677b]">
                          {item.mode}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Schedule Link */}
            <div className="border-t border-slate-200 px-5 py-5">
              <button
                type="button"
                className="flex items-center gap-2 text-sm font-semibold text-cyan-800 transition hover:text-cyan-950"
              >
                View class schedule
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute</p>
          <p>Student Portal · My Batches</p>
        </footer>
      </div>
    </div>
  );
};

export default Batches;

// import React from "react";
import { ArrowRight } from "lucide-react";

const Batches = () => {
  const batches = [
    {
      batch: "FSD-101",
      course: "Full Stack Development",
      trainer: "Ankit Sharma",
      timing: "Mon & Wed · 10:00 AM",
      mode: "On campus",
    },
    {
      batch: "PY-102",
      course: "Python Programming",
      trainer: "Priya Patil",
      timing: "Tue & Thu · 12:30 PM",
      mode: "On campus",
    },
    {
      batch: "DA-103",
      course: "Data Analytics",
      trainer: "Neha Desai",
      timing: "Sat · 3:00 PM",
      mode: "On campus",
    },
  ];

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

        {/* Batch Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Batch
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Course
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Trainer
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Regular timing
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-600">
                    Mode
                  </th>
                </tr>
              </thead>

              <tbody>
                {batches.map((item) => (
                  <tr
                    key={item.batch}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {item.batch}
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
          <div className="px-5 py-5">
            <button
              type="button"
              className="flex items-center gap-2 text-sm font-semibold text-cyan-800 transition hover:text-cyan-950"
            >
              View class schedule
              <ArrowRight size={16} />
            </button>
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

export default Batches;

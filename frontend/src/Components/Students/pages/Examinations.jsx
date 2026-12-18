
import React from "react";

const Examinations = () => {
  const examinations = [
    {
      name: "React Fundamentals Midterm",
      course: "Full Stack Development",
      date: "24 Dec 2026",
      status: "Upcoming",
      marks: "—",
    },
    {
      name: "Python Practical Assessment",
      course: "Python Programming",
      date: "9 Dec 2026",
      status: "Published",
      marks: "42 / 50",
    },
    {
      name: "Data Analysis Quiz",
      course: "Data Analytics",
      date: "4 Dec 2026",
      status: "Published",
      marks: "46 / 50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Examinations
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Check upcoming assessments and see your published marks.
          </p>
        </div>

        {/* Examinations Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Examination
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Course
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Date
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Status
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Marks
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-slate-600">
                    Details
                  </th>
                </tr>
              </thead>

              <tbody>
                {examinations.map((exam) => (
                  <tr
                    key={exam.name}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-5 text-sm font-semibold text-slate-800">
                      {exam.name}
                    </td>

                    <td className="px-5 py-5 text-sm text-slate-700">
                      {exam.course}
                    </td>

                    <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-700">
                      {exam.date}
                    </td>

                    <td className="px-5 py-5">
                      {exam.status === "Upcoming" ? (
                        <span className="inline-flex rounded-full bg-[#f0ebfa] px-3 py-1 text-xs font-semibold text-[#74609f]">
                          Upcoming
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-[#e5f4ed] px-3 py-1 text-xs font-semibold text-[#39765f]">
                          Published
                        </span>
                      )}
                    </td>

                    <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-700">
                      {exam.marks}
                    </td>

                    <td className="px-5 py-5">
                      <button
                        type="button"
                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                      >
                        View
                      </button>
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

export default Examinations;

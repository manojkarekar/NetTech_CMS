
import React, { useState } from "react";

const Assignments = () => {
  const [statusFilter, setStatusFilter] = useState("All statuses");

  const assignments = [
    {
      title: "Build a Responsive Portfolio",
      course: "Full Stack Development",
      dueDate: "19 Dec 2026",
      status: "Pending",
      score: null,
    },
    {
      title: "Python Functions Practice",
      course: "Python Programming",
      dueDate: "21 Dec 2026",
      status: "Pending",
      score: null,
    },
    {
      title: "Sales Dashboard Wireframe",
      course: "Data Analytics",
      dueDate: "12 Dec 2026",
      status: "Graded",
      score: 86,
    },
    {
      title: "React Component Exercise",
      course: "Full Stack Development",
      dueDate: "5 Dec 2026",
      status: "Graded",
      score: 90,
    },
  ];

  const filteredAssignments = assignments.filter((assignment) => {
    if (statusFilter === "All statuses") return true;
    return assignment.status === statusFilter;
  });

  const pendingCount = assignments.filter(
    (assignment) => assignment.status === "Pending"
  ).length;

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Assignments
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Find your coursework, check deadlines and submit your work.
          </p>
        </div>

        {/* Coursework Card */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {/* Card Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
              <h2 className="text-base font-bold text-slate-800">
                Coursework
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {pendingCount} pending assignments
              </p>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-cyan-700"
            >
              <option>All statuses</option>
              <option>Pending</option>
              <option>Graded</option>
            </select>
          </div>

          {/* Assignments Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Assignment
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Course
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Due date
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-sm font-semibold text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredAssignments.map((assignment) => (
                  <tr
                    key={assignment.title}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {assignment.title}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {assignment.course}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                      {assignment.dueDate}
                    </td>

                    <td className="px-5 py-4">
                      {assignment.status === "Pending" ? (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-[#fff2df] px-3 py-1 text-xs font-semibold text-[#8b612c]">
                          Pending
                        </span>
                      ) : (
                        <span className="inline-flex whitespace-nowrap rounded-full bg-[#e5f4ed] px-3 py-1 text-xs font-semibold text-[#39765f]">
                          Graded · {assignment.score}%
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                      >
                        {assignment.status === "Pending" ? "Submit" : "View"}
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredAssignments.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No assignments found.
                    </td>
                  </tr>
                )}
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

export default Assignments;

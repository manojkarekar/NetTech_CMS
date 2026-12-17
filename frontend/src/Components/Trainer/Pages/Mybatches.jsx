
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const batches = [
  {
    batch: "FSD-101",
    course: "Full Stack Development",
    timing: "10:00 AM – 11:30 AM",
    students: 24,
    completion: 72,
    nextClass: "17 Dec 2026 · 10:00 AM",
  },
  {
    batch: "PY-102",
    course: "Python Programming",
    timing: "12:00 PM – 1:30 PM",
    students: 26,
    completion: 58,
    nextClass: "17 Dec 2026 · 12:00 PM",
  },
  {
    batch: "DS-103",
    course: "Data Science",
    timing: "3:00 PM – 4:30 PM",
    students: 22,
    completion: 64,
    nextClass: "17 Dec 2026 · 3:00 PM",
  },
  {
    batch: "CS-104",
    course: "Cyber Security",
    timing: "9:00 AM – 10:30 AM",
    students: 25,
    completion: 81,
    nextClass: "22 Dec 2026 · 2:00 PM",
  },
  {
    batch: "FSD-105",
    course: "Full Stack Development",
    timing: "2:00 PM – 3:30 PM",
    students: 23,
    completion: 46,
    nextClass: "18 Dec 2026 · 2:00 PM",
  },
  {
    batch: "PY-106",
    course: "Python Programming",
    timing: "11:00 AM – 12:30 PM",
    students: 24,
    completion: 67,
    nextClass: "19 Dec 2026 · 2:00 PM",
  },
  {
    batch: "DS-107",
    course: "Data Science",
    timing: "4:00 PM – 5:30 PM",
    students: 21,
    completion: 53,
    nextClass: "18 Dec 2026 · 10:00 AM",
  },
  {
    batch: "CS-108",
    course: "Cyber Security",
    timing: "5:00 PM – 6:30 PM",
    students: 21,
    completion: 62,
    nextClass: "19 Dec 2026 · 10:00 AM",
  },
];

const MyBatches = () => {
  const [selectedCourse, setSelectedCourse] = useState("All batches");

  const navigate = useNavigate();

  const courses = [
    "All batches",
    ...new Set(batches.map((item) => item.course)),
  ];

  const filteredBatches =
    selectedCourse === "All batches"
      ? batches
      : batches.filter(
          (item) => item.course === selectedCourse
        );

  const handleViewStudents = (batchCode) => {
    navigate(`/trainer/my-students?batch=${batchCode}`);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-5 md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-5">
        <h1 className="text-3xl font-bold text-slate-800">
          My Batches
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Track your assigned batches, upcoming classes and course completion.
        </p>
      </div>

      {/* BATCH TABLE */}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

        {/* FILTER */}

        <div className="p-4 border-b border-slate-100">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full sm:w-64 border border-slate-200 rounded-lg px-3 py-3 text-sm text-slate-700 bg-white outline-none focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
          >
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px] text-sm">

            <thead className="bg-[#F4F8F9] text-slate-500">
              <tr>
                <th className="text-left font-semibold px-5 py-4">
                  Batch
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Course
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Timing
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Students
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Completion
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Next class
                </th>

                <th className="text-left font-semibold px-5 py-4">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredBatches.map((item) => (
                <tr
                  key={item.batch}
                  className="border-t border-slate-200 hover:bg-[#F8FBFC] transition"
                >

                  {/* BATCH */}

                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {item.batch}
                  </td>

                  {/* COURSE */}

                  <td className="px-5 py-4 text-slate-700">
                    {item.course}
                  </td>

                  {/* TIMING */}

                  <td className="px-5 py-4 text-slate-700 whitespace-nowrap">
                    {item.timing}
                  </td>

                  {/* STUDENTS */}

                  <td className="px-5 py-4 text-slate-700">
                    {item.students}
                  </td>

                  {/* COMPLETION */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3 min-w-[140px]">

                      <div className="h-2 w-24 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#2789A0] rounded-full"
                          style={{
                            width: `${item.completion}%`,
                          }}
                        />
                      </div>

                      <span className="font-medium text-slate-700">
                        {item.completion}%
                      </span>

                    </div>
                  </td>

                  {/* NEXT CLASS */}

                  <td className="px-5 py-4 text-slate-700 whitespace-nowrap">
                    {item.nextClass}
                  </td>

                  {/* ACTION */}

                  <td className="px-5 py-4">
                    <button
                      onClick={() =>
                        handleViewStudents(item.batch)
                      }
                      className="px-4 py-2.5 border border-slate-200 rounded-lg font-medium text-[#286779] bg-white hover:bg-[#E7F4F6] hover:border-[#2789A0] transition whitespace-nowrap"
                    >
                      View Students
                    </button>
                  </td>

                </tr>
              ))}

              {/* EMPTY STATE */}

              {filteredBatches.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center py-10 text-slate-500"
                  >
                    No batches found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 mt-6 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500">
        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>
      </footer>

    </div>
  );
};

export default MyBatches;

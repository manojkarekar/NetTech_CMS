
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";

const studentsData = [
  { id: "NI-2601", name: "Aarav Sharma", course: "Full Stack Development", batch: "FSD-101", attendance: 85, marks: 67 },
  { id: "NI-2602", name: "Diya Patel", course: "Full Stack Development", batch: "FSD-101", attendance: 86, marks: 74 },
  { id: "NI-2603", name: "Rohan Mehta", course: "Full Stack Development", batch: "FSD-101", attendance: 87, marks: 81 },
  { id: "NI-2604", name: "Ananya Rao", course: "Full Stack Development", batch: "FSD-101", attendance: 88, marks: 88 },
  { id: "NI-2605", name: "Vikram Singh", course: "Full Stack Development", batch: "FSD-101", attendance: 89, marks: 95 },
  { id: "NI-2606", name: "Ishita Kulkarni", course: "Full Stack Development", batch: "FSD-101", attendance: 90, marks: 70 },
  { id: "NI-2607", name: "Neel Shah", course: "Full Stack Development", batch: "FSD-101", attendance: 91, marks: 77 },
  { id: "NI-2608", name: "Meera Nair", course: "Full Stack Development", batch: "FSD-101", attendance: 92, marks: 84 },

  { id: "NI-2609", name: "Aditya Joshi", course: "Full Stack Development", batch: "FSD-105", attendance: 76, marks: 72 },
  { id: "NI-2610", name: "Sneha Deshmukh", course: "Full Stack Development", batch: "FSD-105", attendance: 94, marks: 91 },
  { id: "NI-2611", name: "Omkar Pawar", course: "Python Programming", batch: "PY-102", attendance: 82, marks: 65 },
  { id: "NI-2612", name: "Pooja Verma", course: "Python Programming", batch: "PY-102", attendance: 96, marks: 89 },
  { id: "NI-2613", name: "Karan Malhotra", course: "Data Science", batch: "DS-103", attendance: 78, marks: 61 },
  { id: "NI-2614", name: "Priya Gupta", course: "Data Science", batch: "DS-103", attendance: 93, marks: 87 },
  { id: "NI-2615", name: "Rahul More", course: "Cyber Security", batch: "CS-104", attendance: 80, marks: 68 },
  { id: "NI-2616", name: "Sakshi Jain", course: "Cyber Security", batch: "CS-104", attendance: 97, marks: 94 },
];

const MyStudents = () => {
  const [searchParams] = useSearchParams();

  const initialBatch = searchParams.get("batch") || "All batches";

  const [search, setSearch] = useState("");
  const [selectedBatch, setSelectedBatch] = useState(initialBatch);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const rowsPerPage = 8;

  const batches = [
    "All batches",
    ...new Set(studentsData.map((student) => student.batch)),
  ];

  const filteredStudents = useMemo(() => {
    return studentsData.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.id.toLowerCase().includes(search.toLowerCase());

      const matchesBatch =
        selectedBatch === "All batches" ||
        student.batch === selectedBatch;

      return matchesSearch && matchesBatch;
    });
  }, [search, selectedBatch]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / rowsPerPage)
  );

  const startIndex = (currentPage - 1) * rowsPerPage;

  const visibleStudents = filteredStudents.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const getInitials = (name) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const getStatus = (student) => {
    return student.attendance < 80 || student.marks < 70
      ? "Needs attention"
      : "Active";
  };

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleBatchChange = (value) => {
    setSelectedBatch(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-5 md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-5">
        <h1 className="text-3xl font-bold text-slate-800">
          My Students
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Search and manage students enrolled in your assigned batches.
        </p>
      </div>

      {/* STUDENTS TABLE */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* SEARCH AND FILTER */}

        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">

          <div className="relative w-full sm:max-w-[270px]">

            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by name or student ID"
              className="w-full rounded-lg border border-slate-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
            />

          </div>

          <select
            value={selectedBatch}
            onChange={(e) => handleBatchChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-[#2789A0] sm:w-[197px]"
          >
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px] text-sm">

            <thead className="bg-[#F4F8F9] text-slate-500">

              <tr>
                <th className="px-5 py-4 text-left font-semibold">
                  Student ID
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Name
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Course
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Batch
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Attendance
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Marks
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Status
                </th>

                <th className="px-5 py-4 text-left font-semibold">
                  Details
                </th>
              </tr>

            </thead>

            <tbody>

              {visibleStudents.map((student) => {
                const status = getStatus(student);

                return (
                  <tr
                    key={student.id}
                    className="border-t border-slate-200 transition hover:bg-[#F8FBFC]"
                  >

                    {/* STUDENT ID */}

                    <td className="px-5 py-3.5 text-slate-600">
                      {student.id}
                    </td>

                    {/* NAME */}

                    <td className="px-5 py-3.5">

                      <div className="flex items-center gap-2">

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DFF0F3] text-xs font-semibold text-[#286779]">
                          {getInitials(student.name)}
                        </div>

                        <span className="whitespace-nowrap font-medium text-slate-800">
                          {student.name}
                        </span>

                      </div>

                    </td>

                    {/* COURSE */}

                    <td className="px-5 py-3.5 text-slate-700">
                      {student.course}
                    </td>

                    {/* BATCH */}

                    <td className="px-5 py-3.5 text-slate-700">
                      {student.batch}
                    </td>

                    {/* ATTENDANCE */}

                    <td className="px-5 py-3.5 text-slate-700">
                      {student.attendance}%
                    </td>

                    {/* MARKS */}

                    <td className="px-5 py-3.5 text-slate-700">
                      {student.marks}%
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-3.5">

                      <span
                        className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                          status === "Active"
                            ? "bg-[#E5F5EF] text-[#347B63]"
                            : "bg-[#FFF2DE] text-[#94651E]"
                        }`}
                      >
                        {status}
                      </span>

                    </td>

                    {/* DETAILS */}

                    <td className="px-5 py-3.5">

                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 font-medium text-[#286779] transition hover:border-[#2789A0] hover:bg-[#E7F4F6]"
                      >
                        View
                        <ChevronRight size={16} />
                      </button>

                    </td>

                  </tr>
                );
              })}

              {/* EMPTY STATE */}

              {visibleStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-slate-500"
                  >
                    No students found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* PAGINATION */}

        <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-slate-500">

            {filteredStudents.length === 0
              ? "0 students"
              : `${startIndex + 1}–${Math.min(
                  startIndex + rowsPerPage,
                  filteredStudents.length
                )} of ${filteredStudents.length} students`}

          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => page - 1)
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) => page + 1)
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>

          </div>

        </div>

      </div>

      {/* STUDENT DETAILS MODAL */}

      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Student Details
              </h2>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DFF0F3] text-lg font-bold text-[#286779]">
                {getInitials(selectedStudent.name)}
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  {selectedStudent.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {selectedStudent.id}
                </p>
              </div>

            </div>

            <div className="space-y-3 text-sm">

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Course</span>
                <span className="text-right font-medium text-slate-800">
                  {selectedStudent.course}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Batch</span>
                <span className="font-medium text-slate-800">
                  {selectedStudent.batch}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Attendance</span>
                <span className="font-medium text-slate-800">
                  {selectedStudent.attendance}%
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Marks</span>
                <span className="font-medium text-slate-800">
                  {selectedStudent.marks}%
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span className="font-medium text-slate-800">
                  {getStatus(selectedStudent)}
                </span>
              </div>

            </div>

            <button
              onClick={() => setSelectedStudent(null)}
              className="mt-6 w-full rounded-lg bg-[#2789A0] py-3 font-medium text-white hover:bg-[#216F82]"
            >
              Close
            </button>

          </div>

        </div>
      )}

      {/* FOOTER */}

      <footer className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-sm text-slate-500 sm:flex-row">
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

export default MyStudents;

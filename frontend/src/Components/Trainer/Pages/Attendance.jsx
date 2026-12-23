
import { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

// ================= DEMO DATA =================

const batches = [
  { id: "FSD-101", name: "Full Stack Development" },
  { id: "PY-102", name: "Python Programming" },
  { id: "DS-103", name: "Data Science" },
  { id: "CS-104", name: "Cyber Security" },
  { id: "FSD-105", name: "Full Stack Development" },
  { id: "PY-106", name: "Python Programming" },
  { id: "DS-107", name: "Data Science" },
  { id: "CS-108", name: "Cyber Security" },
];

const studentNames = [
  "Aarav Sharma",
  "Diya Patel",
  "Rohan Mehta",
  "Ananya Rao",
  "Vikram Singh",
  "Ishita Kulkarni",
  "Neel Shah",
  "Meera Nair",
  "Kabir Joshi",
  "Riya Desai",
  "Arjun Kapoor",
  "Sneha Patil",
  "Aditya Verma",
  "Pooja Mishra",
  "Rahul Gupta",
  "Kavya Iyer",
  "Om Kulkarni",
  "Avani Shah",
  "Dhruv Nair",
  "Nisha Joshi",
  "Vihaan Desai",
  "Sara Verma",
  "Aryan Patil",
  "Tanvi Rao",
];

// ================= COMPONENT =================

const Attendance = () => {
  const [selectedBatch, setSelectedBatch] = useState("FSD-101");

  const [attendanceDate, setAttendanceDate] = useState(
    "2026-12-17"
  );

  const [students, setStudents] = useState(
    studentNames.map((name, index) => ({
      id: `NI-${2601 + index}`,
      name,
      status: "Present",
    }))
  );

  const [saved, setSaved] = useState(false);

  // ================= PAGINATION =================

  const studentsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(1);

  const totalStudents = students.length;

  const totalPages = Math.ceil(
    totalStudents / studentsPerPage
  );

  const startIndex =
    (currentPage - 1) * studentsPerPage;

  const endIndex = Math.min(
    startIndex + studentsPerPage,
    totalStudents
  );

  const currentStudents = students.slice(
    startIndex,
    endIndex
  );

  // ================= UPDATE STATUS =================

  const handleStatusChange = (studentId, status) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? { ...student, status }
          : student
      )
    );

    setSaved(false);
  };

  // ================= MARK ALL PRESENT =================

  const handleMarkAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "Present",
      }))
    );

    setSaved(false);
  };

  // ================= SAVE ATTENDANCE =================

  const handleSaveAttendance = () => {
    const attendanceData = {
      batch: selectedBatch,
      date: attendanceDate,
      students,
    };

    console.log("Attendance Saved:", attendanceData);

    setSaved(true);
  };

  // ================= PAGE NAVIGATION =================

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
  };

  // ================= SUMMARY =================

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => student.status === "Absent"
  ).length;

  const lateCount = students.filter(
    (student) => student.status === "Late"
  ).length;

  const leaveCount = students.filter(
    (student) => student.status === "Leave"
  ).length;

  // ================= UI =================

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 text-[#263746] sm:p-6 lg:p-8">

      {/* ================= HEADER ================= */}

      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Attendance
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Record and review daily attendance for your assigned batches.
        </p>
      </div>

      {/* ================= ATTENDANCE CARD ================= */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* ================= FILTERS ================= */}

        <div className="flex flex-wrap items-end gap-3 p-4 sm:p-5">

          {/* Batch Select */}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">
              Batch
            </label>

            <select
              value={selectedBatch}
              onChange={(e) => {
                setSelectedBatch(e.target.value);
                setCurrentPage(1);
                setSaved(false);
              }}
              className="h-10 min-w-[180px] rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-[#23778b] focus:ring-2 focus:ring-[#23778b]/10"
            >
              {batches.map((batch) => (
                <option key={batch.id} value={batch.id}>
                  {batch.id} - {batch.name}
                </option>
              ))}
            </select>
          </div>

          {/* Attendance Date */}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">
              Attendance date
            </label>

            <input
              type="date"
              value={attendanceDate}
              onChange={(e) => {
                setAttendanceDate(e.target.value);
                setSaved(false);
              }}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-[#23778b] focus:ring-2 focus:ring-[#23778b]/10"
            />
          </div>

          {/* Mark All Present */}

          <button
            type="button"
            onClick={handleMarkAllPresent}
            className="h-10 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-[#236779] transition hover:border-[#23778b] hover:bg-[#eaf5f7]"
          >
            Mark all present
          </button>

        </div>

        {/* ================= TABLE ================= */}

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[650px] border-collapse text-sm">

            <thead>
              <tr className="bg-[#f3f7f8] text-left text-gray-600">
                <th className="px-4 py-3.5 font-semibold sm:px-5">
                  Student ID
                </th>

                <th className="px-4 py-3.5 font-semibold sm:px-5">
                  Name
                </th>

                <th className="px-4 py-3.5 font-semibold sm:px-5">
                  Attendance status
                </th>
              </tr>
            </thead>

            <tbody>
              {currentStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-t border-gray-200 transition hover:bg-[#f8fbfc]"
                >

                  {/* Student ID */}

                  <td className="px-4 py-3.5 text-gray-600 sm:px-5">
                    {student.id}
                  </td>

                  {/* Student Name */}

                  <td className="px-4 py-3.5 font-medium text-[#263746] sm:px-5">
                    {student.name}
                  </td>

                  {/* Attendance Status */}

                  <td className="px-4 py-3.5 sm:px-5">
                    <select
                      value={student.status}
                      onChange={(e) =>
                        handleStatusChange(
                          student.id,
                          e.target.value
                        )
                      }
                      className={`h-9 min-w-[100px] rounded-lg border px-3 text-sm outline-none transition focus:ring-2 focus:ring-[#23778b]/10 ${
                        student.status === "Present"
                          ? "border-gray-200 bg-white text-gray-700"
                          : student.status === "Absent"
                          ? "border-red-200 bg-red-50 text-red-700"
                          : student.status === "Late"
                          ? "border-amber-200 bg-amber-50 text-amber-700"
                          : "border-blue-200 bg-blue-50 text-blue-700"
                      }`}
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="Leave">Leave</option>
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

        {/* ================= PAGINATION ================= */}

        <div className="flex flex-col gap-4 border-t border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">

          {/* Showing Students */}

          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-medium text-[#263746]">
              {totalStudents === 0 ? 0 : startIndex + 1}
            </span>
            {" - "}
            <span className="font-medium text-[#263746]">
              {endIndex}
            </span>
            {" of "}
            <span className="font-medium text-[#263746]">
              {totalStudents}
            </span>
            {" students"}
          </p>

          {/* Pagination Buttons */}

          <div className="flex flex-wrap items-center gap-2">

            {/* Previous */}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-600 transition hover:bg-[#eaf5f7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            {/* Page Numbers */}

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition ${
                  currentPage === page
                    ? "border-[#216f82] bg-[#216f82] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:bg-[#eaf5f7]"
                }`}
              >
                {page}
              </button>
            ))}

            {/* Next */}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex h-9 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 text-sm font-medium text-gray-600 transition hover:bg-[#eaf5f7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>

        </div>

        {/* ================= FOOTER ================= */}

        <div className="flex flex-col gap-4 border-t border-gray-200 p-4 sm:p-5">

          {/* Attendance Summary */}

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-gray-500">

            <span>
              {students.length} students
            </span>

            <div className="flex flex-wrap gap-3">
              <span className="text-emerald-700">
                Present: {presentCount}
              </span>

              <span className="text-red-600">
                Absent: {absentCount}
              </span>

              <span className="text-amber-600">
                Late: {lateCount}
              </span>

              <span className="text-blue-600">
                Leave: {leaveCount}
              </span>
            </div>

          </div>

          {/* Save Attendance */}

          <div className="flex flex-wrap items-center gap-3">

            <button
              type="button"
              onClick={handleSaveAttendance}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#216f82] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#195d6d] active:scale-[0.98]"
            >
              <Check size={16} />
              Save Attendance
            </button>

            {saved && (
              <span className="text-sm font-medium text-emerald-600">
                Attendance saved successfully!
              </span>
            )}

          </div>

        </div>

      </div>

      {/* ================= PAGE FOOTER ================= */}

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4 text-sm text-gray-500">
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

export default Attendance;

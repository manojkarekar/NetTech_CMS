
import { useState } from "react";
import { Download } from "lucide-react";

const Reports = () => {
  const [selectedBatch, setSelectedBatch] = useState("All batches");

  const batches = [
    "FSD-101",
    "PY-102",
    "DS-103",
    "CS-104",
    "FSD-105",
    "PY-106",
    "DS-107",
    "CS-108",
  ];

  const students = [
    {
      id: "NI-2601",
      name: "Aarav Sharma",
      batch: "FSD-101",
      course: "Full Stack Development",
      marks: 67,
      attendance: 85,
    },
    {
      id: "NI-2602",
      name: "Diya Patel",
      batch: "FSD-101",
      course: "Full Stack Development",
      marks: 74,
      attendance: 86,
    },
    {
      id: "NI-2603",
      name: "Rohan Mehta",
      batch: "FSD-101",
      course: "Full Stack Development",
      marks: 81,
      attendance: 87,
    },
    {
      id: "NI-2604",
      name: "Ananya Rao",
      batch: "PY-102",
      course: "Python Programming",
      marks: 88,
      attendance: 88,
    },
    {
      id: "NI-2605",
      name: "Vikram Singh",
      batch: "PY-102",
      course: "Python Programming",
      marks: 95,
      attendance: 89,
    },
    {
      id: "NI-2606",
      name: "Ishita Kulkarni",
      batch: "DS-103",
      course: "Data Science",
      marks: 70,
      attendance: 90,
    },
    {
      id: "NI-2607",
      name: "Neel Shah",
      batch: "DS-103",
      course: "Data Science",
      marks: 77,
      attendance: 91,
    },
    {
      id: "NI-2608",
      name: "Meera Nair",
      batch: "CS-104",
      course: "Cyber Security",
      marks: 84,
      attendance: 92,
    },
  ];

  const handleDownloadCSV = () => {
    const filteredStudents =
      selectedBatch === "All batches"
        ? students
        : students.filter(
            (student) => student.batch === selectedBatch
          );

    const headers = [
      "Student ID",
      "Student Name",
      "Course",
      "Batch",
      "Marks (%)",
      "Attendance (%)",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.course,
      student.batch,
      student.marks,
      student.attendance,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) => `"${value}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `student-performance-${selectedBatch
      .replace(/\s+/g, "-")
      .toLowerCase()}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full bg-[#f1f7f8] px-5 py-6 sm:px-8">

      {/* Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#243b4b]">
          Reports
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Export academic records for your assigned batches.
        </p>
      </div>

      {/* Report Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5">

        <h2 className="text-sm font-semibold text-[#243b4b]">
          Student performance report
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Download a CSV with marks and attendance for your selected batches.
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 mt-4">

          {/* Batch Select */}
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="w-full sm:w-[177px] border border-gray-200
            rounded-lg px-3 py-2.5 text-sm text-gray-700
            outline-none focus:border-[#176b80] bg-white"
          >
            <option value="All batches">All batches</option>

            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>

          {/* Download Button */}
          <button
            onClick={handleDownloadCSV}
            className="flex items-center justify-center gap-2
            bg-[#176b80] hover:bg-[#12596b] text-white
            px-4 py-2.5 rounded-lg text-sm font-semibold
            transition duration-200"
          >
            <Download size={16} />
            Download CSV
          </button>

        </div>

      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-2
      border-t border-gray-200 mt-5 pt-4 text-sm text-gray-500">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </div>

    </div>
  );
};

export default Reports;

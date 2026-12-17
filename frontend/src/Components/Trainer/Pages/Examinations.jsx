
import { useState } from "react";

const batches = [
  "All batches",
  "FSD-101",
  "PY-102",
  "DS-103",
  "CS-104",
];

const examinationData = [
  {
    id: 1,
    examination: "React fundamentals midterm",
    batch: "FSD-101",
    date: "22 Dec 2026",
    status: "Upcoming",
    pending: 0,
    maxMarks: 100,
    result: "Not available",
  },
  {
    id: 2,
    examination: "Python practical assessment",
    batch: "PY-102",
    date: "15 Dec 2026",
    status: "Completed",
    pending: 4,
    maxMarks: 50,
    result: "Review Evaluation",
  },
  {
    id: 3,
    examination: "Data analysis quiz",
    batch: "DS-103",
    date: "12 Dec 2026",
    status: "Published",
    pending: 0,
    maxMarks: 50,
    result: "View Results",
  },
];

const Examinations = () => {
  const [selectedBatch, setSelectedBatch] =
    useState("All batches");

  const filteredExaminations =
    selectedBatch === "All batches"
      ? examinationData
      : examinationData.filter(
          (exam) => exam.batch === selectedBatch
        );

  const getStatusStyle = (status) => {
    switch (status) {
      case "Upcoming":
        return "bg-[#e5f3f7] text-[#24718a]";

      case "Completed":
        return "bg-[#e5f3f7] text-[#24718a]";

      case "Published":
        return "bg-[#e5f5ed] text-[#267b59]";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const handleAction = (exam) => {
    if (exam.result === "Review Evaluation") {
      alert(`Review evaluation: ${exam.examination}`);
    } else if (exam.result === "View Results") {
      alert(`View results: ${exam.examination}`);
    }
  };

  return (
    <div className="min-h-full bg-[#f2f7f8] px-5 py-6 md:px-8">

      {/* Page Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#19394b]">
          Examinations
        </h1>

        <p className="mt-1 text-sm text-[#667582]">
          Manage assessments and publish results for your batches.
        </p>
      </div>

      {/* Examination Table */}
      <div className="overflow-hidden rounded-xl border border-[#e0e7eb] bg-white shadow-sm">

        {/* Filter */}
        <div className="border-b border-[#edf1f3] px-4 py-3">
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="w-full max-w-[180px] rounded-lg border border-[#dce3e8] bg-white px-3 py-2.5 text-sm text-[#263b4b] outline-none transition focus:border-[#24758a] focus:ring-2 focus:ring-[#24758a]/10"
          >
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-left">

            <thead className="bg-[#f4f8f9]">
              <tr className="text-sm font-medium text-[#607181]">
                <th className="px-4 py-3">Examination</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Pending evaluations</th>
                <th className="px-4 py-3">Max marks</th>
                <th className="px-4 py-3">Results</th>
              </tr>
            </thead>

            <tbody>
              {filteredExaminations.map((exam) => (
                <tr
                  key={exam.id}
                  className="border-b border-[#e3e9ec] text-sm text-[#263b4b] transition hover:bg-[#f8fbfc] last:border-b-0"
                >
                  <td className="px-4 py-3.5 font-medium">
                    {exam.examination}
                  </td>

                  <td className="px-4 py-3.5">
                    {exam.batch}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {exam.date}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                        exam.status
                      )}`}
                    >
                      {exam.status}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    {exam.pending}
                  </td>

                  <td className="px-4 py-3.5">
                    {exam.maxMarks}
                  </td>

                  <td className="px-4 py-3.5">
                    {exam.result === "Not available" ? (
                      <span className="text-[#263b4b]">
                        Not available
                      </span>
                    ) : (
                      <button
                        onClick={() => handleAction(exam)}
                        className="whitespace-nowrap rounded-lg border border-[#dce3e8] bg-white px-3 py-2 text-sm font-medium text-[#28677b] transition hover:border-[#28677b] hover:bg-[#f0f8fa]"
                      >
                        {exam.result}
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredExaminations.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-sm text-gray-500"
                  >
                    No examinations found for this batch.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-5 flex flex-col justify-between gap-3 border-t border-[#dce5e8] pt-4 text-sm text-[#647482] sm:flex-row">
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

export default Examinations;

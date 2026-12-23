
import { useState } from "react";

const batches = [
  "All batches",
  "FSD-101",
  "PY-102",
  "DS-103",
  "CS-104",
];

const initialExaminationData = [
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
  const [examinations, setExaminations] = useState(
    initialExaminationData
  );

  const [selectedBatch, setSelectedBatch] =
    useState("All batches");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    examination: "",
    batch: "",
    date: "",
    maxMarks: "",
    status: "Upcoming",
  });

  const filteredExaminations =
    selectedBatch === "All batches"
      ? examinations
      : examinations.filter(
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const openModal = () => {
    setFormData({
      examination: "",
      batch: "",
      date: "",
      maxMarks: "",
      status: "Upcoming",
    });

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleCreateExam = (e) => {
    e.preventDefault();

    if (
      !formData.examination.trim() ||
      !formData.batch ||
      !formData.date ||
      !formData.maxMarks
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (Number(formData.maxMarks) <= 0) {
      alert("Maximum marks must be greater than zero.");
      return;
    }

    const formattedDate = new Date(
      `${formData.date}T00:00:00`
    ).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newExam = {
      id: Date.now(),
      examination: formData.examination.trim(),
      batch: formData.batch,
      date: formattedDate,
      status: formData.status,
      pending: 0,
      maxMarks: Number(formData.maxMarks),
      result:
        formData.status === "Published"
          ? "View Results"
          : "Not available",
    };

    setExaminations((prev) => [newExam, ...prev]);

    setSelectedBatch("All batches");

    closeModal();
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
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#19394b]">
            Examinations
          </h1>

          <p className="mt-1 text-sm text-[#667582]">
            Manage assessments and publish results for your batches.
          </p>
        </div>

        {/* Add Examination Button */}
        <button
          onClick={openModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#28677b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#205669]"
        >
          <span className="text-lg leading-none">+</span>
          Add Exam
        </button>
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

                  <td className="whitespace-nowrap px-4 py-3.5">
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

      {/* Create Examination Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#e5edf0] px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-[#19394b]">
                  Create Examination
                </h2>

                <p className="mt-1 text-sm text-[#667582]">
                  Schedule a new assessment for your batch.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
              >
                &times;
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleCreateExam}
              className="space-y-5 px-6 py-6"
            >

              {/* Examination Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#263b4b]">
                  Examination Name
                </label>

                <input
                  type="text"
                  name="examination"
                  value={formData.examination}
                  onChange={handleInputChange}
                  placeholder="Enter examination name"
                  required
                  className="w-full rounded-lg border border-[#dce3e8] px-4 py-3 text-sm text-[#263b4b] outline-none transition placeholder:text-gray-400 focus:border-[#28677b] focus:ring-2 focus:ring-[#28677b]/10"
                />
              </div>

              {/* Batch */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#263b4b]">
                  Select Batch
                </label>

                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleInputChange}
                  required
                  className="w-full rounded-lg border border-[#dce3e8] bg-white px-4 py-3 text-sm text-[#263b4b] outline-none transition focus:border-[#28677b] focus:ring-2 focus:ring-[#28677b]/10"
                >
                  <option value="">Select a batch</option>

                  {batches
                    .filter((batch) => batch !== "All batches")
                    .map((batch) => (
                      <option key={batch} value={batch}>
                        {batch}
                      </option>
                    ))}
                </select>
              </div>

              {/* Date and Marks */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#263b4b]">
                    Examination Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-[#dce3e8] bg-white px-3 py-3 text-sm text-[#263b4b] outline-none transition focus:border-[#28677b] focus:ring-2 focus:ring-[#28677b]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#263b4b]">
                    Maximum Marks
                  </label>

                  <input
                    type="number"
                    name="maxMarks"
                    value={formData.maxMarks}
                    onChange={handleInputChange}
                    placeholder="e.g. 100"
                    min="1"
                    required
                    className="w-full rounded-lg border border-[#dce3e8] px-4 py-3 text-sm text-[#263b4b] outline-none transition placeholder:text-gray-400 focus:border-[#28677b] focus:ring-2 focus:ring-[#28677b]/10"
                  />
                </div>

              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#263b4b]">
                  Examination Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-[#dce3e8] bg-white px-4 py-3 text-sm text-[#263b4b] outline-none transition focus:border-[#28677b] focus:ring-2 focus:ring-[#28677b]/10"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Completed">Completed</option>
                  <option value="Published">Published</option>
                </select>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#edf1f3] pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-[#dce3e8] bg-white px-5 py-3 text-sm font-medium text-[#526575] transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#28677b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#205669]"
                >
                  Create Exam
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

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

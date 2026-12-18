
import { useState } from "react";
import {
  FilePlus2,
  Search,
  X,
  Eye,
  ClipboardList,
  Clock,
} from "lucide-react";

// ================= DEMO DATA =================

const initialAssignments = [
  {
    id: 1,
    title: "Build a responsive portfolio",
    batch: "FSD-101",
    deadline: "2026-12-19",
    submissions: 18,
    totalStudents: 24,
    pending: 5,
    maxMarks: 100,
  },
  {
    id: 2,
    title: "Python functions and modules",
    batch: "PY-102",
    deadline: "2026-12-21",
    submissions: 21,
    totalStudents: 26,
    pending: 4,
    maxMarks: 50,
  },
  {
    id: 3,
    title: "Exploratory data analysis",
    batch: "DS-103",
    deadline: "2026-12-23",
    submissions: 16,
    totalStudents: 22,
    pending: 3,
    maxMarks: 100,
  },
];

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

// ================= COMPONENT =================

const Assignments = () => {
  const [assignments, setAssignments] = useState(initialAssignments);

  const [selectedBatch, setSelectedBatch] = useState("All batches");

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [showReviewModal, setShowReviewModal] = useState(false);

  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    batch: "FSD-101",
    deadline: "",
    maxMarks: 100,
    description: "",
  });

  // ================= FILTER =================

  const filteredAssignments = assignments.filter((assignment) => {
    const batchMatch =
      selectedBatch === "All batches" ||
      assignment.batch === selectedBatch;

    const searchMatch = assignment.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return batchMatch && searchMatch;
  });

  // ================= CREATE ASSIGNMENT =================

  const handleCreateAssignment = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.deadline) {
      return;
    }

    const batchStudents = {
      "FSD-101": 24,
      "PY-102": 26,
      "DS-103": 22,
      "CS-104": 25,
      "FSD-105": 23,
      "PY-106": 24,
      "DS-107": 21,
      "CS-108": 21,
    };

    const newAssignment = {
      id: Date.now(),
      title: formData.title,
      batch: formData.batch,
      deadline: formData.deadline,
      submissions: 0,
      totalStudents: batchStudents[formData.batch] || 0,
      pending: 0,
      maxMarks: Number(formData.maxMarks),
      description: formData.description,
    };

    setAssignments((prev) => [...prev, newAssignment]);

    setFormData({
      title: "",
      batch: "FSD-101",
      deadline: "",
      maxMarks: 100,
      description: "",
    });

    setShowCreateModal(false);
  };

  // ================= REVIEW SUBMISSION =================

  const handleReview = (assignment) => {
    setSelectedAssignment(assignment);
    setShowReviewModal(true);
  };

  // ================= FORMAT DATE =================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ================= UI =================

  return (
    <div className="min-h-full bg-[#f3f7f8] p-4 sm:p-6 lg:p-8 text-[#263746]">

      {/* ================= HEADER ================= */}

      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Assignments
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create assignments and evaluate your students’ submissions.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#216f82] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#195d6d]"
        >
          <FilePlus2 size={16} />
          Create Assignment
        </button>

      </div>

      {/* ================= MAIN CARD ================= */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* FILTER SECTION */}

        <div className="flex flex-wrap items-center justify-between gap-3 p-4">

          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="h-10 min-w-[175px] rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#216f82]"
          >
            <option value="All batches">All batches</option>

            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assignments..."
              className="h-10 w-full rounded-lg border border-gray-200 pl-9 pr-3 text-sm outline-none focus:border-[#216f82] sm:w-64"
            />
          </div>

        </div>

        {/* ================= TABLE ================= */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px] border-collapse text-sm">

            <thead>
              <tr className="bg-[#f3f7f8] text-left text-gray-600">

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Assignment
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Batch
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Deadline
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Submissions
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Pending evaluations
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Max marks
                </th>

                <th className="px-4 py-3 font-semibold sm:px-5">
                  Action
                </th>

              </tr>
            </thead>

            <tbody>

              {filteredAssignments.map((assignment) => (

                <tr
                  key={assignment.id}
                  className="border-t border-gray-200 transition hover:bg-[#f8fbfc]"
                >

                  {/* ASSIGNMENT */}

                  <td className="px-4 py-4 font-medium sm:px-5">
                    {assignment.title}
                  </td>

                  {/* BATCH */}

                  <td className="px-4 py-4 text-gray-600 sm:px-5">
                    {assignment.batch}
                  </td>

                  {/* DEADLINE */}

                  <td className="px-4 py-4 text-gray-600 sm:px-5">
                    {formatDate(assignment.deadline)}
                  </td>

                  {/* SUBMISSIONS */}

                  <td className="px-4 py-4 text-gray-600 sm:px-5">
                    {assignment.submissions} / {assignment.totalStudents}
                  </td>

                  {/* PENDING */}

                  <td className="px-4 py-4 sm:px-5">

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4df] px-2.5 py-1 text-xs font-medium text-[#94651b]">
                      <Clock size={12} />
                      {assignment.pending} pending
                    </span>

                  </td>

                  {/* MAX MARKS */}

                  <td className="px-4 py-4 text-gray-600 sm:px-5">
                    {assignment.maxMarks}
                  </td>

                  {/* ACTION */}

                  <td className="px-4 py-3 sm:px-5">

                    <button
                      onClick={() => handleReview(assignment)}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-[#216f82] transition hover:border-[#216f82] hover:bg-[#edf7f9]"
                    >
                      <Eye size={15} />
                      Review Submission
                    </button>

                  </td>

                </tr>

              ))}

              {/* EMPTY STATE */}

              {filteredAssignments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    <ClipboardList
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="font-medium">
                      No assignments found
                    </p>

                    <p className="mt-1 text-sm">
                      Try selecting another batch or creating an assignment.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ================= FOOTER ================= */}

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4 text-sm text-gray-500">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </footer>

      {/* ================= CREATE MODAL ================= */}

      {showCreateModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-200 p-5">

              <div>
                <h2 className="text-xl font-bold">
                  Create Assignment
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Create a new assignment for your batch.
                </p>
              </div>

              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL FORM */}

            <form
              onSubmit={handleCreateAssignment}
              className="space-y-4 p-5"
            >

              {/* TITLE */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Assignment title
                </label>

                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter assignment title"
                  className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#216f82]"
                />
              </div>

              {/* BATCH */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select batch
                </label>

                <select
                  value={formData.batch}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      batch: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#216f82]"
                >
                  {batches.map((batch) => (
                    <option key={batch} value={batch}>
                      {batch}
                    </option>
                  ))}
                </select>
              </div>

              {/* DEADLINE */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Submission deadline
                </label>

                <input
                  type="date"
                  required
                  min="2026-12-17"
                  value={formData.deadline}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      deadline: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#216f82]"
                />
              </div>

              {/* MARKS */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Maximum marks
                </label>

                <input
                  type="number"
                  min="1"
                  required
                  value={formData.maxMarks}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maxMarks: e.target.value,
                    })
                  }
                  className="h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#216f82]"
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Instructions
                </label>

                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter assignment instructions..."
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-[#216f82]"
                />
              </div>

              {/* ACTIONS */}

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">

                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#216f82] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#195d6d]"
                >
                  <FilePlus2 size={16} />
                  Create Assignment
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= REVIEW MODAL ================= */}

      {showReviewModal && selectedAssignment && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

            <div className="flex items-center justify-between border-b border-gray-200 p-5">

              <h2 className="text-xl font-bold">
                Review Submission
              </h2>

              <button
                onClick={() => setShowReviewModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="space-y-4 p-5">

              <div>
                <p className="text-sm text-gray-500">
                  Assignment
                </p>

                <p className="mt-1 font-semibold">
                  {selectedAssignment.title}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Batch
                </p>

                <p className="mt-1 font-medium">
                  {selectedAssignment.batch}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Deadline
                </p>

                <p className="mt-1 font-medium">
                  {formatDate(selectedAssignment.deadline)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-lg bg-[#f3f7f8] p-4">

                  <p className="text-sm text-gray-500">
                    Submissions
                  </p>

                  <p className="mt-1 text-xl font-bold">
                    {selectedAssignment.submissions} / {selectedAssignment.totalStudents}
                  </p>

                </div>

                <div className="rounded-lg bg-[#fff4df] p-4">

                  <p className="text-sm text-gray-500">
                    Pending review
                  </p>

                  <p className="mt-1 text-xl font-bold text-[#94651b]">
                    {selectedAssignment.pending}
                  </p>

                </div>

              </div>

              <div className="rounded-lg border border-gray-200 p-4">

                <p className="text-sm text-gray-500">
                  Maximum marks
                </p>

                <p className="mt-1 font-semibold">
                  {selectedAssignment.maxMarks} marks
                </p>

              </div>

              <button
                onClick={() => setShowReviewModal(false)}
                className="w-full rounded-lg bg-[#216f82] py-2.5 text-sm font-semibold text-white hover:bg-[#195d6d]"
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
export default Assignments;

import { useEffect, useState } from "react";
import assignmentService from "../../../Services/assignmentService";

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  const [statusFilter, setStatusFilter] = useState("All statuses");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [answer, setAnswer] = useState("");

  const [modalMode, setModalMode] = useState("submit");
  const [submitting, setSubmitting] = useState(false);

  // -------------------------------------------------
  // LOAD ASSIGNMENTS AND SUBMISSIONS
  // -------------------------------------------------

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [assignmentResponse, submissionResponse] =
        await Promise.all([
          assignmentService.getMyAssignments(),
          assignmentService.getMySubmissions(),
        ]);

      setAssignments(
        Array.isArray(assignmentResponse)
          ? assignmentResponse
          : assignmentResponse.results || []
      );

      setSubmissions(
        Array.isArray(submissionResponse)
          ? submissionResponse
          : submissionResponse.results || []
      );
    } catch (err) {
      setError(
        err.message || "Failed to load assignments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // -------------------------------------------------
  // FIND SUBMISSION
  // -------------------------------------------------

  const getSubmission = (assignmentId) => {
    return submissions.find(
      (submission) =>
        Number(submission.assignment) === Number(assignmentId)
    );
  };

  // -------------------------------------------------
  // GET STATUS
  // -------------------------------------------------

  const getStatus = (assignment) => {
    const submission = getSubmission(assignment.id);

    if (!submission) {
      return "Pending";
    }

    if (
      submission.status === "REVIEWED" ||
      submission.status === "GRADED"
    ) {
      return "Graded";
    }

    return "Submitted";
  };

  // -------------------------------------------------
  // FILTER ASSIGNMENTS
  // -------------------------------------------------

  const filteredAssignments = assignments.filter(
    (assignment) => {
      if (statusFilter === "All statuses") {
        return true;
      }

      return getStatus(assignment) === statusFilter;
    }
  );

  const pendingCount = assignments.filter(
    (assignment) => getStatus(assignment) === "Pending"
  ).length;

  // -------------------------------------------------
  // OPEN SUBMIT MODAL
  // -------------------------------------------------

  const handleSubmitClick = (assignment) => {
    setSelectedAssignment(assignment);
    setAnswer("");
    setModalMode("submit");
  };

  // -------------------------------------------------
  // OPEN VIEW MODAL
  // -------------------------------------------------

  const handleViewClick = (assignment) => {
    setSelectedAssignment(assignment);

    const submission = getSubmission(assignment.id);

    setAnswer(submission?.answer || "");
    setModalMode("view");
  };

  // -------------------------------------------------
  // SUBMIT ASSIGNMENT
  // -------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedAssignment) {
      return;
    }

    if (!answer.trim()) {
      alert("Please enter your assignment answer.");
      return;
    }

    try {
      setSubmitting(true);

      await assignmentService.submitAssignment({
        assignment: selectedAssignment.id,
        answer: answer.trim(),
      });

      setSelectedAssignment(null);
      setAnswer("");

      await loadData();

      alert("Assignment submitted successfully.");
    } catch (err) {
      alert(
        err.message || "Failed to submit assignment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // -------------------------------------------------
  // FORMAT DATE
  // -------------------------------------------------

  const formatDate = (date) => {
    if (!date) {
      return "No deadline";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // -------------------------------------------------
  // STATUS BADGE
  // -------------------------------------------------

  const StatusBadge = ({ status }) => {
    const styles = {
      Pending: "bg-[#fff2df] text-[#8b612c]",
      Submitted: "bg-blue-100 text-blue-700",
      Graded: "bg-[#e5f4ed] text-[#39765f]",
    };

    return (
      <span
        className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
          styles[status] || styles.Pending
        }`}
      >
        {status}
      </span>
    );
  };

  // -------------------------------------------------
  // RENDER
  // -------------------------------------------------

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* HEADER */}

        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Assignments
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Find your coursework, check deadlines and submit your work.
          </p>
        </div>

        {/* COURSEWORK CARD */}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-4 p-4">

            <div>
              <h2 className="text-base font-bold text-slate-800">
                Coursework
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {pendingCount} pending assignments
              </p>
            </div>

            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-cyan-700"
              >
                <option>All statuses</option>
                <option>Pending</option>
                <option>Submitted</option>
                <option>Graded</option>
              </select>

              <button
                onClick={loadData}
                type="button"
                className="rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800"
              >
                Refresh
              </button>
            </div>
          </div>

          {/* LOADING */}

          {loading && (
            <div className="p-10 text-center text-sm text-slate-500">
              Loading assignments...
            </div>
          )}

          {/* ERROR */}

          {!loading && error && (
            <div className="m-5 rounded-lg border border-red-200 bg-red-50 p-5 text-center">

              <p className="text-sm font-medium text-red-600">
                {error}
              </p>

              <button
                onClick={loadData}
                className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Retry
              </button>
            </div>
          )}

          {/* TABLE */}

          {!loading && !error && (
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

                  {filteredAssignments.map((assignment) => {
                    const status = getStatus(assignment);
                    const submission = getSubmission(assignment.id);

                    return (
                      <tr
                        key={assignment.id}
                        className="border-t border-slate-200 transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                          {assignment.title}
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-700">
                          {assignment.course_name ||
                            assignment.course?.name ||
                            "Course"}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                          {formatDate(assignment.due_date)}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={status} />

                          {status === "Graded" && (
                            <p className="mt-1 text-xs text-slate-500">
                              Score: {submission.marks_obtained}/
                              {assignment.total_marks}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4">

                          {status === "Pending" ? (
                            <button
                              onClick={() =>
                                handleSubmitClick(assignment)
                              }
                              className="rounded-lg border border-cyan-700 bg-white px-3.5 py-2.5 text-sm font-semibold text-cyan-800 hover:bg-cyan-50"
                            >
                              Submit
                            </button>
                          ) : (
                            <button
                              onClick={() =>
                                handleViewClick(assignment)
                              }
                              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              View
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}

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
          )}
        </div>

        {/* FOOTER */}

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p>Student portal · Assignments</p>
        </footer>
      </div>

      {/* SUBMIT / VIEW MODAL */}

      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-start justify-between">

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {modalMode === "submit"
                    ? "Submit Assignment"
                    : "Assignment Details"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedAssignment.title}
                </p>
              </div>

              <button
                onClick={() => setSelectedAssignment(null)}
                className="text-xl text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="mb-4 rounded-lg bg-slate-50 p-4">

              <p className="text-sm font-semibold text-slate-700">
                {selectedAssignment.course_name ||
                  selectedAssignment.course?.name ||
                  "Course"}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Due: {formatDate(selectedAssignment.due_date)}
              </p>

              {selectedAssignment.description && (
                <p className="mt-3 text-sm text-slate-600">
                  {selectedAssignment.description}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit}>

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Your Answer
              </label>

              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={6}
                readOnly={modalMode === "view"}
                placeholder="Write your assignment answer here..."
                className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-cyan-700"
              />

              {modalMode === "view" && (
                <div className="mt-4 rounded-lg bg-green-50 p-4">

                  <p className="text-sm font-semibold text-green-800">
                    Status: {getStatus(selectedAssignment)}
                  </p>

                  {getSubmission(selectedAssignment.id)?.marks_obtained != null && (
                    <p className="mt-2 text-sm text-green-700">
                      Marks:{" "}
                      {getSubmission(selectedAssignment.id).marks_obtained}
                      {" / "}
                      {selectedAssignment.total_marks}
                    </p>
                  )}

                  <p className="mt-2 text-sm text-slate-600">
                    Feedback:{" "}
                    {getSubmission(selectedAssignment.id)?.trainer_feedback ||
                      "No feedback available yet."}
                  </p>
                </div>
              )}

              <div className="mt-5 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setSelectedAssignment(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>

                {modalMode === "submit" && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-lg bg-cyan-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-800 disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Assignment"}
                  </button>
                )}
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Assignments;

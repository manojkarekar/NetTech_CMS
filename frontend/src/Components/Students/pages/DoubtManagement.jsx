
import { useEffect, useState } from "react";
import {
  MessageCircle,
  Send,
  Clock,
  CheckCircle,
  CircleHelp,
  Eye,
  RefreshCw,
} from "lucide-react";

import doubtManagementService from "../../../Services/doubtManagementService";

const DoubtManagement = () => {
  const [filter, setFilter] = useState("All Doubts");
  const [showForm, setShowForm] = useState(false);

  const [courses, setCourses] = useState([]);
  const [doubts, setDoubts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    course: "",
    description: "",
  });

  // Normalize API list responses
  const normalizeList = (response) => {
    const data =
      response?.results ??
      response?.data?.results ??
      response?.data ??
      response;

    return Array.isArray(data) ? data : [];
  };

  // Handle Django REST Framework errors
  const getErrorMessage = (err) => {
    if (typeof err?.message === "string" && err.message) {
      return err.message;
    }

    if (typeof err === "string") {
      return err;
    }

    return "Something went wrong. Please try again.";
  };

  // LOAD COURSES
  const loadCourses = async () => {
  try {
    const response = await doubtManagementService.getMyCourses();

    const courseList = Array.isArray(response)
      ? response
      : response?.results || [];

    setCourses(courseList);
  } catch (err) {
    setError(err?.message || "Failed to load courses.");
  }
};

  // LOAD STUDENT DOUBTS
  const loadDoubts = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await doubtManagementService.getMyDoubts();

      const data = normalizeList(response);

      setDoubts(data);
    } catch (err) {
      console.error("Load Doubts Error:", err);

      setError(
        err?.message ||
          "Failed to load doubts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // INITIAL LOAD
  useEffect(() => {
    loadCourses();
    loadDoubts();
  }, []);

  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT DOUBT
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setSubmitting(true);
    setError("");
    setSuccess("");

    await doubtManagementService.createDoubt({
      course: Number(formData.course),
      question: formData.description.trim(),
    });

    setFormData({
      title: "",
      course: "",
      description: "",
    });

    setShowForm(false);

    setSuccess("Your doubt has been submitted successfully.");

    await loadDoubts();

  } catch (err) {
    setError(
      err?.message || "Failed to submit doubt. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // NORMALIZE STATUS
  const normalizeStatus = (status) => {
    const value = String(status || "PENDING").toUpperCase();

    if (value === "ANSWERED") return "Answered";

    if (value === "IN_PROGRESS") return "In Progress";

    return "Pending";
  };

  // STATUS BADGE
  const statusStyle = (status) => {
    const normalized = normalizeStatus(status);

    if (normalized === "Answered") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (normalized === "In Progress") {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  // FILTER DOUBTS
  const filteredDoubts = doubts.filter((doubt) => {
    if (filter === "All Doubts") return true;

    return normalizeStatus(doubt.status) === filter;
  });

  const pendingCount = doubts.filter(
    (doubt) => normalizeStatus(doubt.status) === "Pending"
  ).length;

  const answeredCount = doubts.filter(
    (doubt) => normalizeStatus(doubt.status) === "Answered"
  ).length;

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* PAGE HEADER */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Doubt Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Ask questions, get help from trainers and track your doubts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setError("");
              setSuccess("");
              setShowForm((prev) => !prev);
            }}
            className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#216b7d]"
          >
            <MessageCircle size={17} />
            Ask a Doubt
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {success}
          </div>
        )}

        {/* STATISTICS */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Doubts</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {doubts.length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Pending Doubts</p>

            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Answered Doubts</p>

            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {answeredCount}
            </h2>
          </div>
        </div>

        {/* ASK DOUBT FORM */}
        {showForm && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <h2 className="mb-5 text-lg font-bold text-slate-800">
              Submit a New Doubt
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* TITLE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Doubt Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter your doubt title"
                  required
                  maxLength={255}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                />
              </div>

              {/* COURSE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course
                </label>

                <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl outline-none transition-all duration-200 hover:border-slate-300 focus:border-[#278599] focus:ring-4 focus:ring-[#278599]/10 cursor-pointer"
      >
      <option value="">Select Course</option>

  {Array.isArray(courses) &&
    courses.map((course) => {
      if (!course) return null;

      return (
        <option
          key={course.course_id}
          value={course.course_id}
        >
          {course.title}
        </option>
      );
    })}
</select>

                {!coursesLoading && courses.length === 0 && (
                  <p className="mt-2 text-xs text-red-600">
                    No courses found. Check your courses API.
                  </p>
                )}
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Explain your doubt in detail..."
                  required
                  rows={4}
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                />
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-3">

                <button
                  type="submit"
                  disabled={submitting || coursesLoading}
                  className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#216b7d] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={16} />

                  {submitting
                    ? "Submitting..."
                    : "Submit Doubt"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

              </div>
            </form>
          </div>
        )}

        {/* MY DOUBTS */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-base font-bold text-slate-800">
                My Doubts
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track questions submitted to your trainers.
              </p>
            </div>

            <div className="flex gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-cyan-700"
              >
                <option>All Doubts</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Answered</option>
              </select>

              <button
                type="button"
                onClick={loadDoubts}
                disabled={loading}
                title="Refresh doubts"
                className="rounded-lg border border-slate-200 px-3 py-2.5 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw size={17} />
              </button>
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="py-12 text-center text-sm text-slate-500">
              Loading doubts...
            </div>
          )}

          {/* DOUBT LIST */}
          {!loading && (
            <div className="space-y-4">

              {filteredDoubts.map((doubt) => (

                <div
                  key={doubt.id}
                  className="rounded-xl border border-slate-200 p-5 transition hover:bg-slate-50"
                >

                  <div className="flex flex-wrap items-start justify-between gap-3">

                    <div className="flex items-start gap-3">

                      <div className="rounded-lg bg-[#e7f4f6] p-3 text-[#28677b]">
                        <CircleHelp size={20} />
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-slate-800">
                          {doubt.title ||
                            doubt.question?.split("\n")[0] ||
                            "Student Doubt"}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {doubt.course?.name ||
                            doubt.course_name ||
                            doubt.course}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(doubt.status)}`}
                    >
                      {normalizeStatus(doubt.status)}
                    </span>
                  </div>

                  <p className="mt-4 whitespace-pre-line text-sm leading-6 text-slate-600">
                    {doubt.description || doubt.question}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm text-slate-500">

                    <div className="flex flex-wrap items-center gap-4">

                      <span>
                        Trainer:{" "}
                        {doubt.trainer?.name ||
                          doubt.trainer_name ||
                          "Assigned Trainer"}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {formatDate(
                          doubt.created_at || doubt.date
                        )}
                      </span>
                    </div>

                    {normalizeStatus(doubt.status) === "Answered" && (
                      <span className="flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle size={15} />
                        Trainer replied
                      </span>
                    )}
                  </div>

                  {/* TRAINER RESPONSE */}
                  {(doubt.response || doubt.answer) && (
                    <div className="mt-4 rounded-lg bg-[#edf7f5] p-4">

                      <h4 className="mb-2 text-sm font-bold text-emerald-800">
                        Trainer Response
                      </h4>

                      <p className="whitespace-pre-line text-sm leading-6 text-slate-700">
                        {doubt.response || doubt.answer}
                      </p>
                    </div>
                  )}

                </div>
              ))}

              {filteredDoubts.length === 0 && (
                <div className="py-12 text-center">

                  <Eye
                    className="mx-auto mb-3 text-slate-400"
                    size={32}
                  />

                  <p className="text-sm text-slate-500">
                    No doubts found for this status.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p>Student portal</p>
        </footer>

      </div>
    </div>
  );
};

export default DoubtManagement;

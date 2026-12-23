
import { useEffect, useState } from "react";
import academicProgressService from "../../../Services/academicProgressService";

const AcademicProgress = () => {
  const [data, setData] = useState({
    stats: {
      overall_performance: 0,
      assignment_average: 0,
      exam_average: 0,
    },
    courses: [],
    assessments: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProgress = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await academicProgressService.getMyAcademicProgress();

      setData(response);
    } catch (err) {
      setError(
        err.message || "Unable to load academic progress."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const stats = [
    {
      label: "Overall Performance",
      value: `${data.stats.overall_performance}%`,
    },
    {
      label: "Average Assignment Score",
      value: `${data.stats.assignment_average}%`,
    },
    {
      label: "Average Exam Score",
      value: `${data.stats.exam_average}%`,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f1f8f8] p-6">
        <div className="mx-auto max-w-[1600px] animate-pulse space-y-5">
          <div className="h-8 w-64 rounded bg-slate-200" />

          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-32 rounded-xl bg-white"
              />
            ))}
          </div>

          <div className="h-72 rounded-xl bg-white" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f1f8f8] p-6">
        <div className="rounded-xl bg-white p-6 text-center">
          <p className="text-sm text-red-600">{error}</p>

          <button
            onClick={fetchProgress}
            className="mt-4 rounded-lg bg-[#27869c] px-4 py-2 text-sm font-semibold text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Academic Progress
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              See how you're doing across coursework and examinations.
            </p>
          </div>

          <button
            onClick={fetchProgress}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-medium text-slate-500">
                {stat.label}
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
                {stat.value}
              </h2>
            </div>
          ))}
        </div>

        {/* Courses */}
        <section className="mb-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800">
            Course Completion
          </h2>

          {data.courses.length === 0 ? (
            <p className="mt-5 text-sm text-slate-500">
              No course progress available yet.
            </p>
          ) : (
            <div className="mt-5 space-y-6">
              {data.courses.map((course, index) => (
                <div key={course.id}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-800">
                      {course.course_name}
                    </p>

                    <span className="text-sm font-bold text-slate-800">
                      {course.completion_percentage}%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${
                        index % 3 === 0
                          ? "bg-[#27869c]"
                          : index % 3 === 1
                          ? "bg-[#8066b6]"
                          : "bg-[#398b72]"
                      }`}
                      style={{
                        width: `${Math.min(
                          course.completion_percentage,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>
                      Assignment: {course.assignment_average}%
                    </span>

                    <span>
                      Exam: {course.exam_average}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Assessments */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-800">
            Assessment Performance
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Published grades and assessment results
          </p>

          {data.assessments.length === 0 ? (
            <p className="mt-5 text-sm text-slate-500">
              No published assessment results available.
            </p>
          ) : (
            <div className="mt-5 space-y-5">
              {data.assessments.map((assessment) => (
                <div key={assessment.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {assessment.title}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {assessment.course_name} ·{" "}
                        {assessment.assessment_type}
                      </p>
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      {assessment.score_percentage}%
                    </span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#27869c]"
                      style={{
                        width: `${Math.min(
                          assessment.score_percentage,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    Score: {assessment.score} / {assessment.max_score}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute</p>
          <p>Student portal · Academic progress</p>
        </footer>
      </div>
    </div>
  );
};

export default AcademicProgress;

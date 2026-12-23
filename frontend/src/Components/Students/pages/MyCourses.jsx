
import React, { useCallback, useEffect, useState } from "react";
import { Code2, Terminal, Database, ArrowRight, BookOpen } from "lucide-react";
import studentService from "../../../Services/studentService";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch courses assigned to the logged-in student
      const response = await studentService.getMyCourses();

      const data = Array.isArray(response)
        ? response
        : response?.results || response?.courses || [];

      setCourses(data);
    } catch (err) {
      setError(
        err?.message || "Unable to load your courses. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const getCourseIcon = (title = "") => {
    const name = title.toLowerCase();

    if (name.includes("python")) return Terminal;
    if (name.includes("data") || name.includes("analytics")) return Database;
    return Code2;
  };

  const getCourseColors = (index) => {
    const colors = [
      {
        iconBg: "bg-[#e5f4f7]",
        iconColor: "text-[#28758a]",
        progressColor: "bg-[#27859a]",
      },
      {
        iconBg: "bg-[#f0ebfa]",
        iconColor: "text-[#7860b0]",
        progressColor: "bg-[#8066b6]",
      },
      {
        iconBg: "bg-[#e7f4ee]",
        iconColor: "text-[#37816c]",
        progressColor: "bg-[#398b72]",
      },
    ];

    return colors[index % colors.length];
  };

  const getProgress = (course) => {
    const value = Number(course.progress ?? course.progress_percentage ?? 0);
    return Math.min(100, Math.max(0, value));
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            My Courses
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Continue learning and track your course completion.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="h-11 w-11 rounded-lg bg-slate-200" />
                <div className="mt-4 h-5 w-3/4 rounded bg-slate-200" />
                <div className="mt-2 h-4 w-1/2 rounded bg-slate-200" />
                <div className="mt-6 h-2 w-full rounded bg-slate-200" />
                <div className="mt-5 h-10 w-28 rounded-lg bg-slate-200" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
            <p className="text-sm text-red-600">{error}</p>

            <button
              onClick={fetchCourses}
              className="mt-4 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800"
            >
              Retry
            </button>
          </div>
        ) : courses.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <BookOpen className="mx-auto h-12 w-12 text-slate-300" />

            <h2 className="mt-4 text-lg font-semibold text-slate-800">
              No Courses Assigned
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your enrolled courses will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course, index) => {
              const title =
                course.title || course.course_name || course.name || "Course";

              const instructor =
                course.instructor_name ||
                course.instructor?.name ||
                course.teacher_name ||
                "Instructor not assigned";

              const code =
                course.code || course.course_code || course.id;

              const progress = getProgress(course);
              const Icon = getCourseIcon(title);
              const colors = getCourseColors(index);

              return (
                <div
                  key={course.id || code}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg ${colors.iconBg} ${colors.iconColor}`}
                  >
                    <Icon size={21} />
                  </div>

                  <h2 className="mt-4 text-base font-bold text-slate-800">
                    {title}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {instructor} · {code}
                  </p>

                  <div className="mt-5">
                    <p className="mb-2 text-sm text-slate-500">
                      Course progress
                    </p>

                    <div className="flex items-center gap-3">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${colors.progressColor}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <span className="text-sm font-bold text-slate-800">
                        {progress}%
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (course.id) {
                        window.location.href = `/student/my-courses/${course.id}`;
                      }
                    }}
                    className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                  >
                    View Course
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute</p>
          <p>Student Portal · My Courses</p>
        </footer>
      </div>
    </div>
  );
};

export default Courses;

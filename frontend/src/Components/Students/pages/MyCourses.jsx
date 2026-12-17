
// import React from "react";
import { Code2, Terminal, Database, ArrowRight } from "lucide-react";

const Courses = () => {
  const courses = [
    {
      title: "Full Stack Development",
      instructor: "Ankit Sharma",
      code: "FSD-101",
      progress: 72,
      icon: Code2,
      iconBg: "bg-[#e5f4f7]",
      iconColor: "text-[#28758a]",
      progressColor: "bg-[#27859a]",
    },
    {
      title: "Python Programming",
      instructor: "Priya Patil",
      code: "PY-102",
      progress: 58,
      icon: Terminal,
      iconBg: "bg-[#f0ebfa]",
      iconColor: "text-[#7860b0]",
      progressColor: "bg-[#8066b6]",
    },
    {
      title: "Data Analytics",
      instructor: "Neha Desai",
      code: "DA-103",
      progress: 84,
      icon: Database,
      iconBg: "bg-[#e7f4ee]",
      iconColor: "text-[#37816c]",
      progressColor: "bg-[#398b72]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            My Courses
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Continue learning and track your course completion.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <div
                key={course.code}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Course Icon */}
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${course.iconBg} ${course.iconColor}`}
                >
                  <Icon size={21} />
                </div>

                {/* Course Details */}
                <h2 className="mt-4 text-base font-bold text-slate-800">
                  {course.title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {course.instructor} · {course.code}
                </p>

                {/* Progress */}
                <div className="mt-5">
                  <p className="mb-2 text-sm text-slate-500">
                    Course progress
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full ${course.progressColor}`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      {course.progress}%
                    </span>
                  </div>
                </div>

                {/* View Course Button */}
                <button
                  type="button"
                  className="mt-5 flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
                >
                  View Course
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p>Student portal · Demo session</p>
        </footer>
      </div>
    </div>
  );
};

export default Courses;

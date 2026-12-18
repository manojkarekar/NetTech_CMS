

const AcademicProgress = () => {
  const stats = [
    {
      label: "Overall performance",
      value: "88%",
    },
    {
      label: "Average assignment score",
      value: "88%",
    },
    {
      label: "Average exam score",
      value: "88%",
    },
  ];

  const courses = [
    {
      name: "Full Stack Development",
      progress: 72,
      color: "bg-[#27869c]",
    },
    {
      name: "Python Programming",
      progress: 58,
      color: "bg-[#8066b6]",
    },
    {
      name: "Data Analytics",
      progress: 84,
      color: "bg-[#398b72]",
    },
  ];

  const assessments = [
    {
      name: "Sales Dashboard Wireframe",
      score: 86,
      color: "bg-[#27869c]",
    },
    {
      name: "React Component Exercise",
      score: 90,
      color: "bg-[#27869c]",
    },
    {
      name: "Python Practical Assessment",
      score: 84,
      color: "bg-[#8066b6]",
    },
    {
      name: "Data Analysis Quiz",
      score: 92,
      color: "bg-[#8066b6]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Academic Progress
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            See how you're doing across coursework and examinations.
          </p>
        </div>

        {/* Performance Statistics */}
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

        {/* Course Completion and Assessment Performance */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {/* Course Completion */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-800">
              Course Completion
            </h2>

            <div className="mt-5 space-y-6">
              {courses.map((course) => (
                <div key={course.name}>
                  <p className="text-sm font-medium text-slate-800">
                    {course.name}
                  </p>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full ${course.color}`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      {course.progress}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Assessment Performance */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-slate-800">
              Assessment Performance
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Published grades shown as percentages
            </p>

            <div className="mt-5 space-y-5">
              {assessments.map((assessment) => (
                <div key={assessment.name}>
                  <p className="text-sm font-medium text-slate-800">
                    {assessment.name}
                  </p>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full ${assessment.color}`}
                        style={{ width: `${assessment.score}%` }}
                      />
                    </div>

                    <span className="text-sm font-bold text-slate-800">
                      {assessment.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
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

export default AcademicProgress;

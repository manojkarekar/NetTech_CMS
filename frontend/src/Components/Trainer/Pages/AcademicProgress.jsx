
const studentProgress = [
  { course: "Full Stack Development", batch: "FSD-101", progress: 72 },
  { course: "Python Programming", batch: "PY-102", progress: 58 },
  { course: "Data Science", batch: "DS-103", progress: 64 },
  { course: "Cyber Security", batch: "CS-104", progress: 81 },
  { course: "Full Stack Development", batch: "FSD-105", progress: 46 },
  { course: "Python Programming", batch: "PY-106", progress: 67 },
  { course: "Data Science", batch: "DS-107", progress: 53 },
  { course: "Cyber Security", batch: "CS-108", progress: 62 },
];

const batchPerformance = [
  { batch: "FSD-101", marks: 82 },
  { batch: "PY-102", marks: 82 },
  { batch: "DS-103", marks: 83 },
  { batch: "CS-104", marks: 82 },
  { batch: "FSD-105", marks: 82 },
  { batch: "PY-106", marks: 82 },
  { batch: "DS-107", marks: 83 },
  { batch: "CS-108", marks: 83 },
];

const ProgressBar = ({ value }) => {
  return (
    <div className="h-[7px] w-full overflow-hidden rounded-full bg-[#e9edef]">
      <div
        className="h-full rounded-full bg-[#27889b] transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
};

const AcademicProgress = () => {
  return (
    <div className="min-h-full bg-[#f2f7f7] px-5 py-6 md:px-8">

      {/* Page Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#19394b]">
          Academic Progress
        </h1>

        <p className="mt-1 text-sm text-[#667582]">
          Track student performance and course completion across your batches.
        </p>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

        {/* Student Academic Progress */}
        <div className="rounded-xl border border-[#e0e7eb] bg-white p-4 shadow-sm">

          <div className="mb-4">
            <h2 className="text-sm font-bold text-[#19394b]">
              Student Academic Progress
            </h2>

            <p className="mt-1 text-xs text-[#667582]">
              Coursework completion by assigned batch
            </p>
          </div>

          <div className="space-y-4">
            {studentProgress.map((item, index) => (
              <div key={index}>

                {/* Course and Batch */}
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#263b4b]">
                    {item.course}
                  </span>

                  <span className="text-xs text-[#647482]">
                    {item.batch}
                  </span>
                </div>

                {/* Progress */}
                <div className="flex items-center gap-3">
                  <ProgressBar value={item.progress} />

                  <span className="min-w-[28px] text-right text-xs font-semibold text-[#19394b]">
                    {item.progress}%
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Batch Performance */}
        <div className="rounded-xl border border-[#e0e7eb] bg-white p-4 shadow-sm">

          <div className="mb-4">
            <h2 className="text-sm font-bold text-[#19394b]">
              Batch Performance
            </h2>

            <p className="mt-1 text-xs text-[#667582]">
              Average marks by batch
            </p>
          </div>

          <div className="space-y-4">
            {batchPerformance.map((item) => (
              <div
                key={item.batch}
                className="flex items-center gap-3"
              >

                {/* Batch ID */}
                <span className="w-[58px] shrink-0 text-xs text-[#647482]">
                  {item.batch}
                </span>

                {/* Marks Progress */}
                <ProgressBar value={item.marks} />

                {/* Percentage */}
                <span className="min-w-[28px] text-right text-xs font-semibold text-[#19394b]">
                  {item.marks}%
                </span>

              </div>
            ))}
          </div>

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

export default AcademicProgress;

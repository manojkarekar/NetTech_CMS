import { BookOpen, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const courses = [
  {
    id: 1,
    name: "Full Stack Development",
    description:
      "Build and deploy complete web applications with React, Node.js and SQL.",
    batches: 2,
    students: 47,
    color: "#2789A0",
    bg: "#E7F4F6",
    batchList: ["FSD-101", "FSD-105"],
  },
  {
    id: 2,
    name: "Python Programming",
    description:
      "Learn programming fundamentals, automation and practical Python projects.",
    batches: 2,
    students: 50,
    color: "#7962BD",
    bg: "#F0EBFA",
    batchList: ["PY-102", "PY-106"],
  },
  {
    id: 3,
    name: "Data Science",
    description:
      "Explore data analysis, visualization, statistics and machine learning.",
    batches: 2,
    students: 43,
    color: "#3F9B83",
    bg: "#E6F5EF",
    batchList: ["DS-103", "DS-107"],
  },
  {
    id: 4,
    name: "Cyber Security",
    description:
      "Develop skills in network fundamentals, security monitoring and risk management.",
    batches: 2,
    students: 46,
    color: "#B58232",
    bg: "#FFF3DF",
    batchList: ["CS-104", "CS-108"],
  },
];

const MyCourses = () => {
  const navigate = useNavigate();

  const handleBatchClick = (batchCode) => {
    navigate(`/trainer/my-batches?batch=${batchCode}`);
  };

  return (
    <div className="min-h-screen bg-[#F4F8F9] p-5 md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-5">
        <h1 className="text-3xl font-bold text-slate-800">
          My Courses
        </h1>

        <p className="text-sm text-slate-500 mt-2">
          Explore the courses assigned to you and their active batches.
        </p>
      </div>

      {/* COURSE GRID */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
          >

            {/* COURSE ICON */}

            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
              style={{
                backgroundColor: course.bg,
                color: course.color,
              }}
            >
              <BookOpen size={22} />
            </div>

            {/* COURSE NAME */}

            <h2 className="text-base font-bold text-slate-800">
              {course.name}
            </h2>

            {/* DESCRIPTION */}

            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              {course.description}
            </p>

            {/* COURSE STATISTICS */}

            <div className="text-sm text-slate-500 mt-4">
              {course.batches} active batches
              <span className="mx-2">·</span>
              {course.students} students
            </div>

            {/* BATCH BUTTONS */}

            <div className="flex flex-wrap gap-2 mt-4">
              {course.batchList.map((batch) => (
                <button
                  key={batch}
                  onClick={() => handleBatchClick(batch)}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#286779] border border-slate-200 rounded-lg hover:bg-[#E7F4F6] hover:border-[#2789A0] transition"
                >
                  {batch}
                  <ArrowRight size={15} />
                </button>
              ))}
            </div>

          </div>
        ))}

      </div>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 mt-6 pt-5 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500">
        <span>Nettech India Institute Management System</span>
        <span>Trainer workspace · Demo session</span>
      </footer>

    </div>
  );
}


export default MyCourses;
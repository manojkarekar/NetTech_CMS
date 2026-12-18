
import { Star } from "lucide-react";

const StudentFeedback = () => {
  const feedbacks = [
    {
      id: 1,
      name: "Aarav Sharma",
      initials: "AS",
      course: "Full Stack Development",
      comment:
        "The React labs made the concepts much easier to understand. I'd love more time for the final project.",
      rating: 5,
    },
    {
      id: 2,
      name: "Ananya Rao",
      initials: "AR",
      course: "Python Programming",
      comment:
        "Clear examples and helpful feedback on the exercises.",
      rating: 5,
    },
    {
      id: 3,
      name: "Meera Nair",
      initials: "MN",
      course: "Data Science",
      comment:
        "The hands-on notebooks were useful. More practice datasets would help.",
      rating: 4,
    },
  ];

  return (
    <div className="min-h-full bg-[#f1f7f7] px-5 py-6 sm:px-8">

      {/* Header */}

      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#203746]">
          Student Feedback
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review ratings and comments submitted by your students.
        </p>
      </div>

      {/* Feedback Cards */}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

        {feedbacks.map((feedback) => (

          <div
            key={feedback.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >

            {/* Student Details */}

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e1f1f4] text-xs font-semibold text-[#176b80]">
                {feedback.initials}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#203746]">
                  {feedback.name}
                </h3>

                <p className="text-xs text-slate-500">
                  {feedback.course}
                </p>
              </div>

            </div>

            {/* Feedback Comment */}

            <p className="mt-4 text-sm leading-6 text-[#344b5b]">
              {feedback.comment}
            </p>

            {/* Rating */}

            <div className="mt-4 flex items-center gap-1">

              <Star
                size={15}
                fill="#95651a"
                stroke="#95651a"
              />

              <span className="text-sm font-medium text-[#95651a]">
                {feedback.rating} / 5
              </span>

            </div>

          </div>

        ))}

      </div>

      {/* Footer */}

      <footer className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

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

export default StudentFeedback;

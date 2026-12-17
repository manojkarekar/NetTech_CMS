
import { useState } from "react";

const DoubtManagement = () => {
  const [doubts, setDoubts] = useState([
    {
      id: 1,
      name: "Aarav Sharma",
      initials: "AS",
      course: "Full Stack Development",
      date: "17 Dec 2026",
      question:
        "When should I use derived values instead of storing the same value in React state?",
      status: "Open",
      reply: "",
    },
    {
      id: 2,
      name: "Ananya Rao",
      initials: "AR",
      course: "Python Programming",
      date: "16 Dec 2026",
      question:
        "Could you explain when a generator is more appropriate than a list comprehension?",
      status: "Open",
      reply: "",
    },
    {
      id: 3,
      name: "Meera Nair",
      initials: "MN",
      course: "Data Science",
      date: "15 Dec 2026",
      question:
        "Why should scaling be fitted on the training set only?",
      status: "Replied",
      reply:
        "Fitting on training data keeps information from the test set out of the model pipeline.",
    },
  ]);

  const [activeDoubt, setActiveDoubt] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleReply = (doubt) => {
    setActiveDoubt(doubt);
    setReplyText(doubt.reply || "");
    setShowModal(true);
  };

  const handleSaveReply = () => {
    if (!replyText.trim()) {
      alert("Please enter your reply.");
      return;
    }

    setDoubts((prev) =>
      prev.map((doubt) =>
        doubt.id === activeDoubt.id
          ? {
              ...doubt,
              reply: replyText,
              status: "Replied",
            }
          : doubt
      )
    );

    setShowModal(false);
    setActiveDoubt(null);
    setReplyText("");
  };

  return (
    <div className="min-h-full bg-[#f1f7f7] px-5 py-6 sm:px-8">

      {/* Header */}

      <div className="mb-5">
        <h1 className="text-2xl font-bold text-[#203746]">
          Doubt Management
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Review and reply to questions from your students.
        </p>
      </div>

      {/* Doubt Cards */}

      <div className="space-y-4">

        {doubts.map((doubt) => (

          <div
            key={doubt.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >

            {/* Student Details */}

            <div className="flex items-start justify-between gap-3">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e1f1f4] text-xs font-semibold text-[#176b80]">
                  {doubt.initials}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#203746]">
                    {doubt.name}
                  </h3>

                  <p className="text-xs text-slate-500">
                    {doubt.course} · {doubt.date}
                  </p>
                </div>

              </div>

              {/* Status */}

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  doubt.status === "Open"
                    ? "bg-[#fff4df] text-[#95651a]"
                    : "bg-[#e6f5ef] text-[#28785b]"
                }`}
              >
                {doubt.status}
              </span>

            </div>

            {/* Question */}

            <p className="mt-4 text-sm leading-6 text-[#344b5b]">
              {doubt.question}
            </p>

            {/* Reply */}

            {doubt.reply && (

              <div className="mt-3 rounded-lg bg-[#f1f7f7] p-3 text-sm text-[#344b5b]">

                <span className="font-semibold text-[#203746]">
                  Your reply:
                </span>{" "}

                {doubt.reply}

              </div>

            )}

            {/* Action */}

            <div className="mt-4">

              <button
                onClick={() => handleReply(doubt)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#176b80] transition hover:border-[#176b80] hover:bg-[#f0f8fa]"
              >
                {doubt.reply ? "Edit Reply" : "Reply"}
              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Reply Modal */}

      {showModal && activeDoubt && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            <h2 className="text-xl font-bold text-[#203746]">
              {activeDoubt.reply ? "Edit Reply" : "Reply to Doubt"}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Student: {activeDoubt.name}
            </p>

            <div className="mt-4 rounded-lg bg-[#f1f7f7] p-3 text-sm text-[#344b5b]">
              {activeDoubt.question}
            </div>

            <textarea
              rows={5}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write your reply here..."
              className="mt-4 w-full resize-none rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-[#176b80]"
            />

            <div className="mt-4 flex justify-end gap-3">

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveReply}
                className="rounded-lg bg-[#176b80] px-4 py-2 text-sm font-semibold text-white hover:bg-[#12586a]"
              >
                Save Reply
              </button>

            </div>

          </div>

        </div>

      )}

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

export default DoubtManagement;

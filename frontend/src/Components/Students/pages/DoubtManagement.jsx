
import  { useState } from "react";
import {
  MessageCircle,
  Send,
  Clock,
  CheckCircle,
  CircleHelp,
  Eye,
} from "lucide-react";

const DoubtManagement = () => {
  const [filter, setFilter] = useState("All Doubts");
  const [showForm, setShowForm] = useState(false);

  const [doubts, setDoubts] = useState([
    {
      id: 1,
      title: "How does useEffect work in React?",
      course: "Full Stack Development",
      description:
        "I want to understand the dependency array and cleanup function in useEffect.",
      trainer: "Ankit Sharma",
      date: "15 Dec 2026",
      status: "Answered",
      response:
        "useEffect is used to handle side effects. The dependency array controls when the effect runs. An empty array runs after the initial render, while dependencies trigger it when their values change.",
    },
    {
      id: 2,
      title: "Python Functions and Return Values",
      course: "Python Programming",
      description:
        "What is the difference between print and return inside a function?",
      trainer: "Priya Patil",
      date: "16 Dec 2026",
      status: "Pending",
      response: "",
    },
    {
      id: 3,
      title: "Power BI Relationships",
      course: "Data Analytics",
      description:
        "How can I create a one-to-many relationship between two tables?",
      trainer: "Neha Desai",
      date: "17 Dec 2026",
      status: "In Progress",
      response: "",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    course: "Full Stack Development",
    description: "",
  });

  const filteredDoubts = doubts.filter((doubt) => {
    return filter === "All Doubts" || doubt.status === filter;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDoubt = {
      id: Date.now(),
      title: formData.title,
      course: formData.course,
      description: formData.description,
      trainer:
        formData.course === "Python Programming"
          ? "Priya Patil"
          : formData.course === "Data Analytics"
          ? "Neha Desai"
          : "Ankit Sharma",
      date: "17 Dec 2026",
      status: "Pending",
      response: "",
    };

    setDoubts([newDoubt, ...doubts]);

    setFormData({
      title: "",
      course: "Full Stack Development",
      description: "",
    });

    setShowForm(false);
  };

  const statusStyle = (status) => {
    if (status === "Answered") {
      return "bg-emerald-50 text-emerald-700";
    }

    if (status === "In Progress") {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-amber-50 text-amber-700";
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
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
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#216b7d]"
          >
            <MessageCircle size={17} />
            Ask a Doubt
          </button>
        </div>

        {/* Statistics */}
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
              {doubts.filter((d) => d.status === "Pending").length}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Answered Doubts</p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
              {doubts.filter((d) => d.status === "Answered").length}
            </h2>
          </div>
        </div>

        {/* Ask Doubt Form */}
        {showForm && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-800">
              Submit a New Doubt
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-700"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course
                </label>

                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-cyan-700"
                >
                  <option>Full Stack Development</option>
                  <option>Python Programming</option>
                  <option>Data Analytics</option>
                </select>
              </div>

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

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-[#287f94] px-4 py-3 text-sm font-semibold text-white hover:bg-[#216b7d]"
                >
                  <Send size={16} />
                  Submit Doubt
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

        {/* Doubt List */}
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
          </div>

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
                        {doubt.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {doubt.course}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                      doubt.status
                    )}`}
                  >
                    {doubt.status}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  {doubt.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm text-slate-500">
                  <div className="flex flex-wrap items-center gap-4">
                    <span>Trainer: {doubt.trainer}</span>

                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {doubt.date}
                    </span>
                  </div>

                  {doubt.status === "Answered" && (
                    <span className="flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle size={15} />
                      Trainer replied
                    </span>
                  )}
                </div>

                {/* Trainer Response */}
                {doubt.response && (
                  <div className="mt-4 rounded-lg bg-[#edf7f5] p-4">
                    <h4 className="mb-2 text-sm font-bold text-emerald-800">
                      Trainer Response
                    </h4>

                    <p className="text-sm leading-6 text-slate-700">
                      {doubt.response}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {filteredDoubts.length === 0 && (
              <div className="py-12 text-center">
                <Eye className="mx-auto mb-3 text-slate-400" size={32} />

                <p className="text-sm text-slate-500">
                  No doubts found for this status.
                </p>
              </div>
            )}
          </div>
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

export default DoubtManagement;


import { useState } from "react";
import {
  CalendarDays,
  CalendarPlus,
  Clock,
  MapPin,
  BookOpen,
  Video,
  X,
} from "lucide-react";

const initialClasses = [
  {
    id: 1,
    course: "Full Stack Development",
    batch: "FSD-101",
    students: 24,
    time: "10:00 AM–11:30 AM",
    location: "Lab 02",
    date: "2026-12-17",
    color: "blue",
  },
  {
    id: 2,
    course: "Python Programming",
    batch: "PY-102",
    students: 26,
    time: "12:00 PM–1:30 PM",
    location: "Room 304",
    date: "2026-12-17",
    color: "purple",
  },
  {
    id: 3,
    course: "Data Science",
    batch: "DS-103",
    students: 22,
    time: "3:00 PM–4:30 PM",
    location: "Lab 01",
    date: "2026-12-17",
    color: "green",
  },
];

const ClassSchedules = () => {
  const [classes, setClasses] = useState(initialClasses);

  const [selectedDate, setSelectedDate] = useState("2026-12-17");

  const [selectedBatch, setSelectedBatch] = useState("All batches");

  const [showModal, setShowModal] = useState(false);

  const [startedClass, setStartedClass] = useState(null);

  const [newClass, setNewClass] = useState({
    course: "",
    batch: "",
    students: "",
    time: "",
    location: "",
    date: "2026-12-17",
  });

  const batches = [
    "All batches",
    ...new Set(classes.map((item) => item.batch)),
  ];

  const filteredClasses = classes.filter((item) => {
    const matchesDate = item.date === selectedDate;

    const matchesBatch =
      selectedBatch === "All batches" ||
      item.batch === selectedBatch;

    return matchesDate && matchesBatch;
  });

  const handleScheduleClass = (e) => {
    e.preventDefault();

    const classData = {
      ...newClass,
      id: Date.now(),
      students: Number(newClass.students),
      color: "blue",
    };

    setClasses((prev) => [...prev, classData]);

    setShowModal(false);

    setNewClass({
      course: "",
      batch: "",
      students: "",
      time: "",
      location: "",
      date: selectedDate,
    });

    setSelectedDate(classData.date);
    setSelectedBatch("All batches");
  };

  const handleStartClass = (item) => {
    setStartedClass(item);
  };

  const colorStyles = {
    blue: "bg-[#E5F3F6] text-[#286779]",
    purple: "bg-[#F0EAFB] text-[#7253A6]",
    green: "bg-[#E5F5EF] text-[#347B63]",
  };

  return (
    <div className="min-h-screen bg-[#F3F7F8] p-5 md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Class Schedule
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Plan and start classes for your assigned batches.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#176B7D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#12596A]"
        >
          <CalendarPlus size={17} />
          Schedule Class
        </button>

      </div>

      {/* SCHEDULE CARD */}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        {/* FILTERS */}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Class date
            </label>

            <div className="relative">

              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700 outline-none focus:border-[#2789A0] sm:w-[146px]"
              />

            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Filter by batch
            </label>

            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-[#2789A0] sm:w-[198px]"
            >
              {batches.map((batch) => (
                <option key={batch} value={batch}>
                  {batch}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* CLASS LIST */}

        <div>

          {filteredClasses.map((item) => (

            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 border-b border-slate-200 py-4 last:border-b-0 sm:flex-row sm:items-center"
            >

              {/* CLASS INFO */}

              <div className="flex items-center gap-3">

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    colorStyles[item.color]
                  }`}
                >
                  <BookOpen size={19} />
                </div>

                <div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.course}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.batch} · {item.students} students
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">

                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {item.time}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {item.location}
                    </span>

                  </div>

                </div>

              </div>

              {/* START CLASS */}

              <button
                onClick={() => handleStartClass(item)}
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-[#286779] transition hover:border-[#2789A0] hover:bg-[#E7F4F6]"
              >
                <Video size={16} />
                Start Class
              </button>

            </div>

          ))}

          {/* EMPTY STATE */}

          {filteredClasses.length === 0 && (
            <div className="py-12 text-center">

              <CalendarDays
                size={35}
                className="mx-auto mb-3 text-slate-300"
              />

              <p className="font-medium text-slate-700">
                No classes scheduled
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Select another date or schedule a new class.
              </p>

            </div>
          )}

        </div>

      </div>

      {/* FOOTER */}

      <footer className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-sm text-slate-500 sm:flex-row">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </footer>

      {/* SCHEDULE CLASS MODAL */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Schedule Class
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <form
              onSubmit={handleScheduleClass}
              className="space-y-4"
            >

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course name
                </label>

                <input
                  required
                  value={newClass.course}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      course: e.target.value,
                    })
                  }
                  placeholder="Full Stack Development"
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Batch
                </label>

                <input
                  required
                  value={newClass.batch}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      batch: e.target.value,
                    })
                  }
                  placeholder="FSD-101"
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Students
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  value={newClass.students}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      students: e.target.value,
                    })
                  }
                  placeholder="24"
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Class date
                </label>

                <input
                  required
                  type="date"
                  value={newClass.date}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      date: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Class timing
                </label>

                <input
                  required
                  value={newClass.time}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      time: e.target.value,
                    })
                  }
                  placeholder="10:00 AM–11:30 AM"
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Classroom / Lab
                </label>

                <input
                  required
                  value={newClass.location}
                  onChange={(e) =>
                    setNewClass({
                      ...newClass,
                      location: e.target.value,
                    })
                  }
                  placeholder="Lab 02"
                  className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#2789A0]"
                />
              </div>

              <div className="flex gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#176B7D] py-3 text-sm font-semibold text-white hover:bg-[#12596A]"
                >
                  Save Class
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* START CLASS MODAL */}

      {startedClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Start Class
              </h2>

              <button
                onClick={() => setStartedClass(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            <p className="text-sm text-slate-600">
              Ready to start the class for:
            </p>

            <div className="my-4 rounded-lg bg-[#F3F7F8] p-4">

              <p className="font-semibold text-slate-800">
                {startedClass.course}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {startedClass.batch} · {startedClass.students} students
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {startedClass.time} · {startedClass.location}
              </p>

            </div>

            <button
              onClick={() => setStartedClass(null)}
              className="w-full rounded-lg bg-[#176B7D] py-3 text-sm font-semibold text-white hover:bg-[#12596A]"
            >
              Continue to Class
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default ClassSchedules;

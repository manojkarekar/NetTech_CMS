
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

// ================= DEMO DATA =================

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

// ================= COMPONENT =================

const ClassSchedules = () => {
  const [classes, setClasses] = useState(initialClasses);

  const [selectedDate, setSelectedDate] = useState(
    "2026-12-17"
  );

  const [selectedBatch, setSelectedBatch] = useState(
    "All batches"
  );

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

  // ================= BATCHES =================

  const batches = [
    "All batches",
    ...new Set(classes.map((item) => item.batch)),
  ];

  // ================= FILTER =================

  const filteredClasses = classes.filter((item) => {
    const matchesDate = item.date === selectedDate;

    const matchesBatch =
      selectedBatch === "All batches" ||
      item.batch === selectedBatch;

    return matchesDate && matchesBatch;
  });

  // ================= OPEN MODAL =================

  const handleOpenModal = () => {
    setNewClass({
      course: "",
      batch: "",
      students: "",
      time: "",
      location: "",
      date: selectedDate,
    });

    setShowModal(true);
  };

  // ================= CLOSE MODAL =================

  const handleCloseModal = () => {
    setShowModal(false);
  };

  // ================= INPUT CHANGE =================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewClass((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SCHEDULE CLASS =================

  const handleScheduleClass = (e) => {
    e.preventDefault();

    if (
      !newClass.course.trim() ||
      !newClass.batch.trim() ||
      !newClass.students ||
      !newClass.time.trim() ||
      !newClass.location.trim() ||
      !newClass.date
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (Number(newClass.students) <= 0) {
      alert("Students must be greater than zero.");
      return;
    }

    const classData = {
      id: Date.now(),
      course: newClass.course.trim(),
      batch: newClass.batch.trim(),
      students: Number(newClass.students),
      time: newClass.time.trim(),
      location: newClass.location.trim(),
      date: newClass.date,
      color: "blue",
    };

    setClasses((prev) => [...prev, classData]);

    setSelectedDate(classData.date);
    setSelectedBatch("All batches");

    setShowModal(false);

    setNewClass({
      course: "",
      batch: "",
      students: "",
      time: "",
      location: "",
      date: classData.date,
    });
  };

  // ================= START CLASS =================

  const handleStartClass = (item) => {
    setStartedClass(item);
  };

  // ================= COLOR STYLES =================

  const colorStyles = {
    blue: "bg-[#E5F3F6] text-[#286779]",
    purple: "bg-[#F0EAFB] text-[#7253A6]",
    green: "bg-[#E5F5EF] text-[#347B63]",
  };

  // ================= UI =================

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
          type="button"
          onClick={handleOpenModal}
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

          {/* CLASS DATE */}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Class date
            </label>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700 outline-none focus:border-[#2789A0] sm:w-[180px]"
            />
          </div>

          {/* BATCH FILTER */}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Filter by batch
            </label>

            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-[#2789A0] sm:w-[220px]"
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
                    colorStyles[item.color] ||
                    colorStyles.blue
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
                type="button"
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

      {/* PAGE FOOTER */}

      <footer className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-sm text-slate-500 sm:flex-row">

        <span>
          Nettech India Institute Management System
        </span>

        <span>
          Trainer workspace · Demo session
        </span>

      </footer>

      {/* ================= SCHEDULE CLASS MODAL ================= */}

      {showModal && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >

          {/* MODAL CONTAINER */}

          <div
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-6 py-5">

              <h2 className="text-xl font-bold text-slate-800">
                Schedule Class
              </h2>

              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={20} />
              </button>

            </div>

            {/* MODAL FORM */}

            <form
              onSubmit={handleScheduleClass}
              className="flex min-h-0 flex-1 flex-col"
            >

              {/* SCROLLABLE FORM CONTENT */}

              <div className="space-y-5 overflow-y-auto px-6 py-5">

                {/* COURSE NAME */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Course name
                  </label>

                  <input
                    required
                    name="course"
                    value={newClass.course}
                    onChange={handleInputChange}
                    placeholder="Full Stack Development"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

                {/* BATCH */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Batch
                  </label>

                  <input
                    required
                    name="batch"
                    value={newClass.batch}
                    onChange={handleInputChange}
                    placeholder="FSD-101"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

                {/* STUDENTS */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Students
                  </label>

                  <input
                    required
                    type="number"
                    name="students"
                    min="1"
                    value={newClass.students}
                    onChange={handleInputChange}
                    placeholder="24"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

                {/* CLASS DATE */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Class date
                  </label>

                  <input
                    required
                    type="date"
                    name="date"
                    value={newClass.date}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

                {/* CLASS TIMING */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Class timing
                  </label>

                  <input
                    required
                    name="time"
                    value={newClass.time}
                    onChange={handleInputChange}
                    placeholder="10:00 AM–11:30 AM"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

                {/* CLASSROOM */}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Classroom / Lab
                  </label>

                  <input
                    required
                    name="location"
                    value={newClass.location}
                    onChange={handleInputChange}
                    placeholder="Lab 02"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-[#2789A0] focus:ring-2 focus:ring-[#2789A0]/10"
                  />
                </div>

              </div>

              {/* MODAL FOOTER */}

              <div className="flex shrink-0 flex-col gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:flex-row">

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#176B7D] py-3 text-sm font-semibold text-white transition hover:bg-[#12596A]"
                >
                  Save Class
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= START CLASS MODAL ================= */}

      {startedClass && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setStartedClass(null)}
        >

          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* HEADER */}

            <div className="mb-4 flex items-center justify-between">

              <h2 className="text-xl font-bold text-slate-800">
                Start Class
              </h2>

              <button
                type="button"
                onClick={() => setStartedClass(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* CLASS DETAILS */}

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
              type="button"
              onClick={() => setStartedClass(null)}
              className="w-full rounded-lg bg-[#176B7D] py-3 text-sm font-semibold text-white transition hover:bg-[#12596A]"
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

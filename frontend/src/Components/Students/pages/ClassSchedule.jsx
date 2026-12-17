
// import React from "react";
import { Clock, MapPin } from "lucide-react";

const ClassSchedule = () => {
  const classes = [
    {
      day: "17",
      month: "DEC",
      title: "React Hooks & State Management",
      course: "Full Stack Development",
      trainer: "Ankit Sharma",
      time: "10:00–11:30 AM",
      room: "Lab 02",
      today: true,
    },
    {
      day: "18",
      month: "DEC",
      title: "Functions & Modules",
      course: "Python Programming",
      trainer: "Priya Patil",
      time: "12:30–2:00 PM",
      room: "Room 304",
      today: false,
    },
    {
      day: "20",
      month: "DEC",
      title: "Data Visualization with Power BI",
      course: "Data Analytics",
      trainer: "Neha Desai",
      time: "3:00–4:30 PM",
      room: "Lab 01",
      today: false,
    },
    {
      day: "22",
      month: "DEC",
      title: "Building Reusable Components",
      course: "Full Stack Development",
      trainer: "Ankit Sharma",
      time: "10:00–11:30 AM",
      room: "Lab 02",
      today: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Class Schedule
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Plan ahead with your upcoming classes at Thane Campus.
          </p>
        </div>

        {/* Upcoming Sessions */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Upcoming Sessions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              4 classes in the next 7 days
            </p>
          </div>

          {/* Classes List */}
          <div className="mt-4">
            {classes.map((item) => (
              <div
                key={item.day + item.title}
                className="flex items-center gap-3 border-b border-slate-200 py-4 last:border-b-0"
              >
                {/* Date */}
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-[#e7f4f6] text-[#28677b]">
                  <span className="text-sm font-bold">
                    {item.day}
                  </span>

                  <span className="text-[10px] font-semibold">
                    {item.month}
                  </span>
                </div>

                {/* Class Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.course} · {item.trainer}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {item.time}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {item.room}
                    </span>
                  </div>
                </div>

                {/* Today Badge */}
                {item.today && (
                  <span className="shrink-0 rounded-full bg-[#e7f4f6] px-3 py-1 text-xs font-semibold text-[#28677b]">
                    Today
                  </span>
                )}
              </div>
            ))}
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

export default ClassSchedule;

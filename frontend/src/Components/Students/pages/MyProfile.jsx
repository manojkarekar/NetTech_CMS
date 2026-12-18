
// import React from "react";

const Profile = () => {
  const student = {
    name: "Aarav Sharma",
    initials: "AS",
    studentId: "NI-ST-2601",
    email: "aarav.sharma@example.com",
    campus: "Thane Campus",
    enrolments: "3 courses",
    status: "Active student",
  };

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Your student information and enrolment details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          {/* Student Information */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#dceff1] text-xl font-bold text-[#326477]">
              {student.initials}
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-800">
                {student.name}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {student.studentId}
              </p>

              <span className="mt-1 inline-flex rounded-full bg-[#e5f4ed] px-3 py-1 text-xs font-semibold text-[#38765f]">
                {student.status}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="my-5 border-t border-slate-200" />

          {/* Profile Details */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">

            <div>
              <p className="text-sm text-slate-500">
                Student ID
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {student.studentId}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Email
              </p>

              <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                {student.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Campus
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {student.campus}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Enrolments
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {student.enrolments}
              </p>
            </div>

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

export default Profile;

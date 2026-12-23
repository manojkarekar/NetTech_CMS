/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  BookOpen,
  Layers,
  MapPin,
  RefreshCw,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

import studentService from "../../../Services/studentService";

const Profile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in student profile
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await studentService.getMyProfile();

      setStudent(response);
    } catch (err) {
      console.error("Failed to load student profile:", err);

      setStudent(null);

      setError(
        err?.message || "Unable to load student profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // Student name
  const studentName =
    student?.name ||
    student?.full_name ||
    student?.user?.full_name ||
    student?.user?.username ||
    "Student";

  // Student initials
  const initials = studentName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");

  // Student status
  const status = student?.status || "Unknown";

  const isActive = status.toUpperCase() === "ACTIVE";

  // Campus / Branch
  const campus =
    student?.branch_name ||
    student?.branch?.name ||
    student?.branch?.branch_name ||
    "Not assigned";

  // Course / Class
  const course =
    student?.student_class ||
    student?.course_name ||
    student?.course?.name ||
    "Not assigned";

  // Section
  const section = student?.section || "Not assigned";

  // Student ID
  const studentId =
    student?.student_id ||
    student?.admission_number ||
    student?.id ||
    "Not available";

  // Email
  const email =
    student?.email ||
    student?.user?.email ||
    "Not available";

  // Phone
  const phone =
    student?.phone ||
    student?.user?.phone ||
    "Not available";

  // Enrollment date
  const joinedDate = student?.created_at
    ? new Date(student.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  // Profile details
  const details = [
    {
      label: "Student ID",
      value: studentId,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: phone,
      icon: Phone,
    },
    {
      label: "Campus / Branch",
      value: campus,
      icon: MapPin,
    },
    {
      label: "Course / Class",
      value: course,
      icon: BookOpen,
    },
    {
      label: "Section",
      value: section,
      icon: Layers,
    },
    {
      label: "Enrollment Date",
      value: joinedDate,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your student information and enrolment details.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchProfile}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={20} className="shrink-0 text-red-600" />

              <div>
                <p className="text-sm font-semibold text-red-800">
                  Failed to load profile
                </p>

                <p className="mt-1 break-words text-sm text-red-600">
                  {error}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={fetchProfile}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="w-full max-w-3xl animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 rounded-full bg-slate-200" />

              <div className="flex-1">
                <div className="h-4 w-40 rounded bg-slate-200" />
                <div className="mt-3 h-3 w-28 rounded bg-slate-100" />
                <div className="mt-3 h-5 w-20 rounded bg-slate-100" />
              </div>
            </div>

            <div className="my-5 border-t border-slate-200" />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {Array.from({ length: 7 }).map((_, index) => (
                <div key={index}>
                  <div className="h-3 w-24 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-36 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Card */}
        {!loading && student && !error && (
          <div className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Student Information */}
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#dceff1] text-xl font-bold text-[#326477]">
                {initials || "ST"}
              </div>

              <div className="min-w-0">
                <h2 className="break-words text-base font-bold text-slate-800">
                  {studentName}
                </h2>

                <p className="mt-1 break-words text-sm text-slate-500">
                  Student ID: {studentId}
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    isActive
                      ? "bg-[#e5f4ed] text-[#38765f]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {status}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-slate-200" />

            {/* Profile Details */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {details.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label}>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Icon size={15} />
                      {item.label}
                    </div>

                    <p className="mt-2 break-words text-sm font-semibold text-slate-800">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !student && !error && (
          <div className="w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <UserRound size={40} className="mx-auto text-slate-400" />

            <h2 className="mt-4 text-lg font-bold text-slate-800">
              Profile not found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              No student profile is associated with your account.
            </p>

            <button
              type="button"
              onClick={fetchProfile}
              className="mt-4 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech India Institute</p>
          <p>Student Portal · My Profile</p>
        </footer>
      </div>
    </div>
  );
};

export default Profile;


import { useCallback, useEffect, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  ChartNoAxesColumnIncreasing,
  Wallet,
  Clock,
  MapPin,
  ChevronRight,
  FileText,
  Bell,
  GraduationCap,
  UserRound,
  RefreshCw,
  AlertCircle,
  Mail,
  Phone,
  Layers,
} from "lucide-react";

import studentService from "../../../Services/studentService";

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <button
          type="button"
          className="flex items-center gap-2 text-sm font-semibold text-cyan-800 transition hover:text-cyan-950"
        >
          {action}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}
        >
          <Icon size={18} />
        </div>

        <ArrowUpRight
          size={17}
          className="text-slate-400 transition group-hover:text-cyan-800"
        />
      </div>

      <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
        {stat.value}
      </h3>

      <p className="mt-1 text-sm font-semibold text-slate-800">
        {stat.label}
      </p>

      <p className="mt-1 text-sm text-slate-500">
        {stat.description}
      </p>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 py-4 last:border-b-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-800">
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-500">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Icon size={23} />
      </div>

      <h3 className="mt-4 text-sm font-semibold text-slate-800">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function LoadingCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="h-4 w-28 rounded bg-slate-200" />
      <div className="mt-5 h-8 w-40 rounded bg-slate-200" />
      <div className="mt-3 h-3 w-24 rounded bg-slate-100" />
    </div>
  );
}

const Overview = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudentProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await studentService.getMyProfile();

      setStudent(response);
    } catch (err) {
      setError(
        err.message ||
          "Unable to load your student profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudentProfile();
  }, [fetchStudentProfile]);

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const studentName =
    student?.name ||
    student?.full_name ||
    "Student";

  const courseName =
    student?.student_class ||
    "Not assigned";

  const section =
    student?.section ||
    "Not assigned";

  const percentage =
    student?.percentage !== null &&
    student?.percentage !== undefined
      ? `${student.percentage}%`
      : "—";

  const status =
    student?.status || "Not available";

  const stats = [
    {
      value: courseName,
      label: "My Course",
      description: "Assigned course",
      icon: BookOpen,
      color: "bg-cyan-50 text-cyan-800",
    },
    {
      value: section,
      label: "My Section",
      description: "Academic section",
      icon: Layers,
      color: "bg-purple-50 text-purple-800",
    },
    {
      value: percentage,
      label: "Performance",
      description: "Recorded percentage",
      icon: ChartNoAxesColumnIncreasing,
      color: "bg-emerald-50 text-emerald-800",
    },
    {
      value: status,
      label: "Account Status",
      description: "Student account",
      icon: ClipboardCheck,
      color: "bg-indigo-50 text-indigo-800",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Overview
          </h1>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
            <CalendarDays
              size={16}
              className="text-cyan-800"
            />

            {formattedDate}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-3">
              <AlertCircle
                size={20}
                className="text-red-600"
              />

              <div>
                <p className="text-sm font-semibold text-red-800">
                  Failed to load student profile
                </p>

                <p className="mt-1 text-sm text-red-600">
                  {error}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={fetchStudentProfile}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        )}

        {/* Welcome Banner */}
        <div className="relative mb-5 overflow-hidden rounded-xl bg-gradient-to-r from-[#153e56] via-[#18566e] to-[#247486] px-6 py-7 text-white sm:px-8 sm:py-9">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />

              STUDENT DASHBOARD
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {loading
                ? "Loading your profile..."
                : `Welcome back, ${studentName}!`}
            </h2>

            <p className="mt-3 text-sm text-cyan-50 sm:text-base">
              Here's your student profile and academic overview.
            </p>

            {student && (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-cyan-100">
                <span className="flex items-center gap-2">
                  <Mail size={15} />
                  {student.email}
                </span>

                {student.phone && (
                  <span className="flex items-center gap-2">
                    <Phone size={15} />
                    {student.phone}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="pointer-events-none absolute -right-2 bottom-0 top-0 hidden w-1/2 items-center justify-center opacity-90 lg:flex">
            <div className="absolute h-48 w-48 rounded-full border border-cyan-200/20" />

            <GraduationCap
              size={180}
              strokeWidth={1}
              className="text-cyan-200"
            />
          </div>
        </div>

        {/* Dynamic Stats */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <LoadingCard key={index} />
              ))
            : student
              ? stats.map((stat) => (
                  <StatCard
                    key={stat.label}
                    stat={stat}
                  />
                ))
              : null}
        </div>

        {/* Student Profile and Academic Information */}
        <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

          {/* Student Profile */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="My Profile"
              subtitle="Your registered student information"
            />

            {loading ? (
              <div className="mt-5 space-y-4 animate-pulse">
                <div className="h-12 rounded bg-slate-100" />
                <div className="h-12 rounded bg-slate-100" />
                <div className="h-12 rounded bg-slate-100" />
              </div>
            ) : student ? (
              <div className="mt-4">
                <InfoRow
                  icon={UserRound}
                  label="Full Name"
                  value={student.name}
                />

                <InfoRow
                  icon={Mail}
                  label="Email Address"
                  value={student.email}
                />

                <InfoRow
                  icon={Phone}
                  label="Phone Number"
                  value={student.phone}
                />

                <InfoRow
                  icon={BookOpen}
                  label="Course / Class"
                  value={student.student_class}
                />

                <InfoRow
                  icon={Layers}
                  label="Section"
                  value={student.section}
                />
              </div>
            ) : (
              <EmptyState
                icon={UserRound}
                title="Profile unavailable"
                description="Unable to retrieve your student profile. Please try again."
              />
            )}
          </section>

          {/* Academic Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Academic Information"
              subtitle="Your current academic record"
            />

            {loading ? (
              <div className="mt-5 space-y-4 animate-pulse">
                <div className="h-12 rounded bg-slate-100" />
                <div className="h-12 rounded bg-slate-100" />
                <div className="h-12 rounded bg-slate-100" />
              </div>
            ) : student ? (
              <div className="mt-4">
                <InfoRow
                  icon={GraduationCap}
                  label="Assigned Course"
                  value={student.student_class}
                />

                <InfoRow
                  icon={ClipboardCheck}
                  label="Recorded Percentage"
                  value={percentage}
                />

                <InfoRow
                  icon={Layers}
                  label="Section"
                  value={student.section}
                />

                <InfoRow
                  icon={ClipboardCheck}
                  label="Account Status"
                  value={student.status}
                />
              </div>
            ) : (
              <EmptyState
                icon={GraduationCap}
                title="Academic record unavailable"
                description="Academic information could not be loaded."
              />
            )}
          </section>
        </div>

        {/* Courses */}
        <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="My Courses"
              subtitle="Course assigned to your student profile"
            />

            <div className="mt-4">
              {loading ? (
                <LoadingCard />
              ) : student?.student_class ? (
                <InfoRow
                  icon={BookOpen}
                  label="Assigned Course"
                  value={student.student_class}
                />
              ) : (
                <EmptyState
                  icon={BookOpen}
                  title="No course assigned"
                  description="Your assigned course will appear here once it is available."
                />
              )}
            </div>
          </section>

          {/* Upcoming Classes */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Upcoming Classes"
              subtitle="Your upcoming class schedule"
            />

            <EmptyState
              icon={CalendarDays}
              title="Schedule not available"
              description="Your backend does not currently provide student class schedules."
            />
          </section>
        </div>

        {/* Attendance and Assignments */}
        <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">

          {/* Attendance */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Attendance"
              subtitle="Your recorded attendance"
            />

            <EmptyState
              icon={ChartNoAxesColumnIncreasing}
              title="Attendance records not available"
              description="A real attendance API is required to display attendance percentage and monthly trends."
            />
          </section>

          {/* Assignments */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Pending Assignments"
              subtitle="Assignments waiting for submission"
            />

            <EmptyState
              icon={ClipboardList}
              title="No assignment data available"
              description="Your backend does not currently provide assignment records."
            />
          </section>
        </div>

        {/* Fees */}
        <section className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Fee Payment Status"
            subtitle="Your fee and payment information"
          />

          <EmptyState
            icon={Wallet}
            title="Fee records not available"
            description="A fee management API is required to display paid fees, pending balances and payment history."
          />
        </section>

        {/* Notifications */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Recent Notifications"
            subtitle="Recent student updates"
          />

          <EmptyState
            icon={Bell}
            title="No notification data available"
            description="Your backend does not currently provide a student notification API."
          />
        </section>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>NetTech Classes · Student Portal</p>

          <p className="flex items-center gap-2">
            Student Dashboard
            <Bell size={15} />
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Overview;

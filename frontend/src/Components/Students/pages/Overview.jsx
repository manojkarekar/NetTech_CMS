import {
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  ClipboardList,
  ChartNoAxesColumnIncreasing,
  Wallet,
  Code2,
  Terminal,
  Database,
  Clock,
  MapPin,
  ChevronRight,
  FileText,
  Bell,
  GraduationCap,
} from "lucide-react";

const stats = [
  {
    value: "3",
    label: "Enrolled Courses",
    description: "Active enrolments",
    icon: BookOpen,
    color: "bg-cyan-50 text-cyan-800",
  },
  {
    value: "93%",
    label: "Attendance",
    description: "112 classes attended",
    icon: ClipboardCheck,
    color: "bg-emerald-50 text-emerald-800",
  },
  {
    value: "4",
    label: "Upcoming Classes",
    description: "Next 7 days",
    icon: CalendarDays,
    color: "bg-purple-50 text-purple-800",
  },
  {
    value: "2",
    label: "Pending Assignments",
    description: "Awaiting submission",
    icon: ClipboardList,
    color: "bg-orange-50 text-orange-800",
  },
  {
    value: "88%",
    label: "Overall Performance",
    description: "Average graded work",
    icon: ChartNoAxesColumnIncreasing,
    color: "bg-indigo-50 text-indigo-800",
  },
  {
    value: "₹5,000",
    label: "Fee Payment Status",
    description: "Balance due",
    icon: Wallet,
    color: "bg-cyan-50 text-cyan-800",
  },
];

const courses = [
  {
    name: "Full Stack Development",
    instructor: "Ankit Sharma",
    code: "FSD-101",
    progress: 72,
    icon: Code2,
    color: "bg-cyan-700",
    iconBg: "bg-cyan-50 text-cyan-800",
  },
  {
    name: "Python Programming",
    instructor: "Priya Patil",
    code: "PY-102",
    progress: 58,
    icon: Terminal,
    color: "bg-purple-600",
    iconBg: "bg-purple-50 text-purple-700",
  },
  {
    name: "Data Analytics",
    instructor: "Neha Desai",
    code: "DA-103",
    progress: 84,
    icon: Database,
    color: "bg-emerald-700",
    iconBg: "bg-emerald-50 text-emerald-800",
  },
];

const classes = [
  {
    day: "17",
    month: "DEC",
    title: "React Hooks & State Management",
    course: "Full Stack Development",
    time: "10:00–11:30 AM",
    room: "Lab 02",
    today: true,
  },
  {
    day: "18",
    month: "DEC",
    title: "Functions & Modules",
    course: "Python Programming",
    time: "12:30–2:00 PM",
    room: "Room 304",
  },
  {
    day: "20",
    month: "DEC",
    title: "Data Visualization with Power BI",
    course: "Data Analytics",
    time: "3:00–4:30 PM",
    room: "Lab 01",
  },
];

const assignments = [
  {
    title: "Build a Responsive Portfolio",
    due: "Due 19 Dec 2026",
  },
  {
    title: "Python Functions Practice",
    due: "Due 21 Dec 2026",
  },
];

const notifications = [
  {
    title: "React lab starts today",
    time: "Today",
    icon: CalendarDays,
    color: "bg-cyan-50 text-cyan-800",
  },
  {
    title: "React midterm date announced",
    time: "Today",
    icon: FileText,
    color: "bg-purple-50 text-purple-700",
  },
  {
    title: "Fee instalment reminder",
    time: "Yesterday",
    icon: Wallet,
    color: "bg-orange-50 text-orange-700",
  },
];

const attendance = [
  { month: "Jun", value: 85 },
  { month: "Jul", value: 90 },
  { month: "Aug", value: 94 },
  { month: "Sept", value: 90 },
  { month: "Oct", value: 100 },
  { month: "Nov", value: 100 },
];

function SectionHeader({ title, subtitle, action, onClick }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>

      {action && (
        <button
          onClick={onClick}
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
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}>
          <Icon size={18} />
        </div>

        <ArrowUpRight
          size={17}
          className="text-slate-400 transition group-hover:text-cyan-800"
        />
      </div>

      <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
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

function CourseCard({ course }) {
  const Icon = course.icon;

  return (
    <div className="flex items-start gap-3 border-b border-slate-100 py-3.5 last:border-b-0">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${course.iconBg}`}
      >
        <Icon size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-slate-800">
          {course.name}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {course.instructor} · {course.code}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full ${course.color}`}
              style={{ width: `${course.progress}%` }}
            />
          </div>

          <span className="text-sm font-bold text-slate-700">
            {course.progress}%
          </span>
        </div>
      </div>

      <button
        aria-label={`Open ${course.name}`}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-cyan-800 transition hover:bg-cyan-50"
      >
        <ChevronRight size={19} />
      </button>
    </div>
  );
}

function ClassItem({ item }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-4 last:border-b-0">
      <div className="flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-cyan-50 text-cyan-800">
        <span className="text-base font-bold">{item.day}</span>
        <span className="text-[10px] font-semibold">{item.month}</span>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-800">
          {item.title}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {item.course}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Clock size={13} />
            {item.time}
          </span>

          <span className="flex items-center gap-1">
            <MapPin size={13} />
            {item.room}
          </span>
        </div>
      </div>

      {item.today && (
        <span className="shrink-0 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
          Today
        </span>
      )}
    </div>
  );
}

function AssignmentItem({ item }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-3.5 last:border-b-0">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
        <ClipboardList size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-800">
          {item.title}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {item.due}
        </p>
      </div>

      <button className="shrink-0 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50">
        Submit
      </button>
    </div>
  );
}

function NotificationItem({ item }) {
  const Icon = item.icon;

  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-3.5 last:border-b-0">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
        <Icon size={18} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-800">
          {item.title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {item.time}
        </p>
      </div>

      <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-700" />

      <ChevronRight size={17} className="text-slate-400" />
    </div>
  );
}

function AttendanceChart() {
  return (
    <div className="mt-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-700" />
        Attendance rate
      </div>

      <div className="mt-4 flex">
        <div className="flex h-36 flex-col justify-between pb-1 pr-3 text-xs text-slate-500">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>

        <div className="relative flex h-36 flex-1 items-end justify-around border-b border-slate-200">
          {[0, 25, 50, 75, 100].map((line) => (
            <div
              key={line}
              className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-slate-200"
              style={{ bottom: `${line}%` }}
            />
          ))}

          {attendance.map((item, index) => (
            <div
              key={item.month}
              className="relative z-10 flex h-full w-8 flex-col items-center justify-end sm:w-10"
            >
              <div
                className={`w-full rounded-t-md ${
                  index === attendance.length - 1
                    ? "bg-cyan-700"
                    : "bg-cyan-200"
                }`}
                style={{ height: `${item.value}%` }}
              />

              <span className="absolute -bottom-6 whitespace-nowrap text-xs text-slate-500">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const  Overview = () => {
  return (
    <div className="min-h-screen bg-[#f1f8f8] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px]">
        {/* Page Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Overview
          </h1>

          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
            <CalendarDays size={16} className="text-cyan-800" />
            Thursday, 17 December 2026
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="relative mb-5 overflow-hidden rounded-xl bg-gradient-to-r from-[#153e56] via-[#18566e] to-[#247486] px-6 py-7 text-white sm:px-8 sm:py-9">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              STUDENT DASHBOARD
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back, Aarav Sharma!
            </h2>

            <p className="mt-3 text-sm text-cyan-50 sm:text-base">
              Here's what's coming up in your courses this week.
            </p>

            <button className="mt-5 flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-cyan-50">
              Go to My Courses
              <ArrowRight size={17} />
            </button>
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

        {/* Stats */}
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Courses and Upcoming Classes */}
        <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="My Courses"
              subtitle="Pick up where you left off"
              action="View all courses"
            />

            <div className="mt-4">
              {courses.map((course) => (
                <CourseCard key={course.code} course={course} />
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Upcoming Classes"
              subtitle="Your next scheduled sessions"
              action="View schedule"
            />

            <div className="mt-4">
              {classes.map((item) => (
                <ClassItem key={item.day + item.title} item={item} />
              ))}
            </div>
          </section>
        </div>

        {/* Attendance and Assignments */}
        <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionHeader
                title="Attendance Trend"
                subtitle="Monthly class attendance"
              />

              <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-cyan-700">
                <option>Last 6 months</option>
                <option>Last 3 months</option>
                <option>This year</option>
              </select>
            </div>

            <AttendanceChart />
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <SectionHeader
              title="Pending Assignments"
              subtitle="Coursework waiting for your submission"
              action="View assignments"
            />

            <div className="mt-4">
              {assignments.map((item) => (
                <AssignmentItem key={item.title} item={item} />
              ))}
            </div>
          </section>
        </div>

        {/* Recent Notifications */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <SectionHeader
            title="Recent Notifications"
            action="View notifications"
          />

          <div className="mt-4">
            {notifications.map((item) => (
              <NotificationItem key={item.title} item={item} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p className="flex items-center gap-2">
            Student portal · Demo session
            <Bell size={15} />
          </p>
        </footer>
      </div>
    </div>
  );
}

export default Overview;

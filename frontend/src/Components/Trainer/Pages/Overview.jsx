import {
  BookOpen,
  Users,
  GraduationCap,
  CalendarDays,
  ClipboardList,
  ClipboardCheck,
  FilePlus2,
  Upload,
  CalendarPlus,
  Video,
  Clock,
  MapPin,
  ArrowRight,
  FileText,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ================= DATA =================

const stats = [
  {
    title: "Assigned Courses",
    value: "4",
    subtitle: "Courses you teach",
    icon: BookOpen,
    color: "blue",
  },
  {
    title: "Active Batches",
    value: "8",
    subtitle: "Currently running",
    icon: Users,
    color: "purple",
  },
  {
    title: "Total Students",
    value: "186",
    subtitle: "Across your batches",
    icon: GraduationCap,
    color: "green",
  },
  {
    title: "Classes This Week",
    value: "16",
    subtitle: "3 scheduled today",
    icon: CalendarDays,
    color: "blue",
  },
  {
    title: "Pending Assignments",
    value: "12",
    subtitle: "Awaiting evaluation",
    icon: ClipboardList,
    color: "orange",
  },
  {
    title: "Average Attendance",
    value: "92%",
    subtitle: "Across your batches",
    icon: ClipboardCheck,
    color: "green",
  },
];

const quickActions = [
  {
    title: "Mark Attendance",
    icon: ClipboardCheck,
    color: "blue",
  },
  {
    title: "Create Assignment",
    icon: FilePlus2,
    color: "purple",
  },
  {
    title: "Upload Study Material",
    icon: Upload,
    color: "green",
  },
  {
    title: "Schedule Class",
    icon: CalendarPlus,
    color: "orange",
  },
];

const attendanceData = [
  { day: "Fri", attendance: 87 },
  { day: "Sat", attendance: 92 },
  { day: "Sun", attendance: 89 },
  { day: "Mon", attendance: 94 },
  { day: "Tue", attendance: 97 },
  { day: "Wed", attendance: 93 },
  { day: "Thu", attendance: 95 },
];

const classes = [
  {
    name: "Full Stack Development",
    code: "FSD-101",
    students: 24,
    time: "10:00 AM–11:30 AM",
    room: "Lab 02",
  },
  {
    name: "Python Programming",
    code: "PY-102",
    students: 26,
    time: "12:00 PM–1:30 PM",
    room: "Room 304",
  },
  {
    name: "Data Science",
    code: "DS-103",
    students: 22,
    time: "3:00 PM–4:30 PM",
    room: "Lab 01",
  },
];

const batches = [
  { code: "FSD-101", score: 82 },
  { code: "PY-102", score: 82 },
  { code: "DS-103", score: 83 },
  { code: "CS-104", score: 82 },
  { code: "FSD-105", score: 82 },
  { code: "PY-106", score: 82 },
  { code: "DS-107", score: 83 },
  { code: "CS-108", score: 83 },
];

const courses = [
  { name: "Full Stack", students: 47, color: "#2789A0" },
  { name: "Python", students: 50, color: "#7962BD" },
  { name: "Data Science", students: 43, color: "#3F9B83" },
  { name: "Cyber Security", students: 46, color: "#E4AA4F" },
];

const academicProgress = [
  { name: "Full Stack Development", code: "FSD-101", progress: 72 },
  { name: "Python Programming", code: "PY-102", progress: 58 },
  { name: "Data Science", code: "DS-103", progress: 64 },
  { name: "Cyber Security", code: "CS-104", progress: 81 },
];

const activities = [
  {
    title: "Attendance marked for FSD-101",
    category: "Attendance",
    time: "Today",
    icon: ClipboardCheck,
  },
  {
    title: "New submissions for Python functions and modules",
    category: "Assignments",
    time: "Today",
    icon: ClipboardList,
  },
  {
    title: "React component patterns added",
    category: "Study Materials",
    time: "Yesterday",
    icon: Upload,
  },
  {
    title: "Data analysis quiz results published",
    category: "Examinations",
    time: "This week",
    icon: FileText,
  },
];

// ================= COMPONENTS =================

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-center">
        <div
          className={`p-2 rounded-lg bg-${item.color}-50 text-${item.color}-700`}
        >
          <Icon size={20} />
        </div>

        <ArrowRight size={17} className="text-slate-500" />
      </div>

      <h2 className="text-2xl font-bold text-slate-800 mt-2">
        {item.value}
      </h2>

      <p className="text-sm font-medium text-slate-800">
        {item.title}
      </p>

      <p className="text-sm text-slate-500 mt-1">
        {item.subtitle}
      </p>
    </div>
  );
}

function SectionCard({ title, subtitle, children, action }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
      <div className="flex justify-between items-start mb-5">
        <div>
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>

        {action}
      </div>

      {children}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden flex-1">
      <div
        className="h-full bg-[#2789A0] rounded-full transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

// ================= MAIN DASHBOARD =================

const Overview = () => {
  const handleAction = (action) => {
    console.log(`${action} clicked`);
  };

  const handleStartClass = (item) => {
    console.log("Starting class:", item.code);
  };

  return (
    <div className="min-h-screen bg-[#F4F8F9] p-4 md:p-6 space-y-5">

      {/* WELCOME BANNER */}

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#12394B] via-[#15546B] to-[#2789A0] text-white p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between gap-5">
          <div>
            <p className="text-sm font-semibold tracking-widest text-cyan-200">
              ● TRAINER WORKSPACE
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-3">
              Good Morning, Ankit!
            </h1>

            <p className="text-sm md:text-base text-cyan-50 mt-3">
              Here's what's happening with your classes and students today.
            </p>
          </div>

          <div className="h-fit flex items-center gap-2 bg-[#12394B]/70 border border-cyan-200/20 rounded-lg px-4 py-3 text-sm">
            <CalendarDays size={17} />
            Thursday, 17 December 2026
          </div>
        </div>
      </div>

      {/* KPI CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((item, index) => (
          <StatCard key={index} item={item} />
        ))}
      </div>

      {/* QUICK ACTIONS */}

      <section>
        <h3 className="font-semibold text-slate-800 mb-3">
          Quick Actions
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickActions.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                onClick={() => handleAction(item.title)}
                className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-[#2789A0] transition"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#E7F4F6] text-[#2789A0]">
                    <Icon size={20} />
                  </div>

                  <span className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </span>
                </div>

                <ArrowRight size={17} className="text-slate-500" />
              </button>
            );
          })}
        </div>
      </section>

      {/* ATTENDANCE AND TODAY'S CLASSES */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

        <SectionCard
          title="Student Attendance Trends"
          subtitle="Average attendance across your batches"
          action={
            <select className="border border-slate-200 rounded-lg p-2 text-sm text-slate-600 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 6 months</option>
            </select>
          }
        >
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#2789A0]" />
            Attendance rate
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2789A0" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#2789A0" stopOpacity={0.02} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />

                <YAxis
                  domain={[80, 100]}
                  tickFormatter={(value) => `${value}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 12 }}
                />

                <Tooltip formatter={(value) => `${value}%`} />

                <Area
                  type="monotone"
                  dataKey="attendance"
                  stroke="#2789A0"
                  strokeWidth={3}
                  fill="url(#attendanceGradient)"
                  dot={{ fill: "#2789A0", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard
          title="Today's Classes"
          subtitle="3 classes scheduled for today"
          action={
            <button
              onClick={() => handleAction("View Schedule")}
              className="text-sm font-semibold text-[#2789A0] flex items-center gap-1"
            >
              View Schedule <ArrowRight size={16} />
            </button>
          }
        >
          <div className="space-y-4">
            {classes.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-0"
              >
                <div className="flex gap-3">
                  <div className="p-3 bg-[#E7F4F6] text-[#2789A0] rounded-lg h-fit">
                    <BookOpen size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">
                      {item.name}
                    </h4>

                    <p className="text-sm text-slate-500 mt-1">
                      {item.code} · {item.students} students
                    </p>

                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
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
                </div>

                <button
                  onClick={() => handleStartClass(item)}
                  className="flex items-center justify-center gap-2 border border-slate-200 rounded-lg px-4 py-2 text-sm font-semibold text-[#2789A0] hover:bg-[#E7F4F6]"
                >
                  <Video size={16} />
                  Start Class
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* BATCH PERFORMANCE AND COURSE DISTRIBUTION */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

        <SectionCard
          title="Batch Performance"
          subtitle="Average marks by batch"
        >
          <div className="space-y-5">
            {batches.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm text-slate-500 w-16">
                  {item.code}
                </span>

                <ProgressBar value={item.score} />

                <span className="text-sm font-semibold text-slate-700 w-10 text-right">
                  {item.score}%
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Course Distribution"
          subtitle="Students enrolled across your courses"
        >
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-44 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={courses}
                    dataKey="students"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {courses.map((item, index) => (
                      <Cell key={index} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-slate-800">
                  186
                </span>
                <span className="text-sm text-slate-500">
                  Students
                </span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-3">
              {courses.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-2 text-slate-500">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </div>

                  <span className="font-semibold text-slate-700">
                    {item.students}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      </div>

      {/* ACADEMIC PROGRESS AND RECENT ACTIVITIES */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">

        <SectionCard
          title="Student Academic Progress"
          subtitle="Coursework completion by assigned batch"
        >
          <div className="space-y-5">
            {academicProgress.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between gap-3 mb-2 text-sm">
                  <span className="font-medium text-slate-800">
                    {item.name}
                  </span>

                  <span className="text-slate-500">
                    {item.code}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <ProgressBar value={item.progress} />

                  <span className="text-sm font-semibold text-slate-700 w-10 text-right">
                    {item.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Recent Activities"
          subtitle="Latest updates across your workspace"
          action={
            <button
              onClick={() => handleAction("View All Activities")}
              className="text-sm font-semibold text-[#2789A0] flex items-center gap-1"
            >
              View all <ArrowRight size={16} />
            </button>
          }
        >
          <div className="space-y-4">
            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex gap-3 border-b border-slate-100 pb-4 last:border-0"
                >
                  <div className="p-3 bg-[#E7F4F6] text-[#2789A0] rounded-lg h-fit">
                    <Icon size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                      {item.category} · {item.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row justify-between gap-2 text-sm text-slate-500">
        <span>Nettech India Institute Management System</span>
        <span>Trainer workspace · Demo session</span>
      </footer>
    </div>
  );
}


export default Overview;
import { Users, FilePlus, BookOpen, Layers, Presentation, IndianRupee, Clock, Calendar, CalendarCheck, ChevronDown, Download, TrendingUp, ArrowRight, } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, Cell, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, } from "recharts";

// ---------- Sample data (replace later with API data) ----------
const stats = [
    { label: "Total Students", value: "1,245", icon: Users, tone: "bg-[#e3f1f6] text-[#2485a4]", trend: "8.2%" },
    { label: "Admissions", value: "86", icon: FilePlus, tone: "bg-[#e5f4ec] text-[#23775a]", trend: "28.4%" },
    { label: "Active Courses", value: "18", icon: BookOpen, tone: "bg-[#eeeafa] text-[#6f5bb0]", note: "Courses offered" },
    { label: "Running Batches", value: "32", icon: Layers, tone: "bg-[#e6effb] text-[#3b6aa8]", note: "Currently active" },
    { label: "Trainers", value: "24", icon: Presentation, tone: "bg-[#e3f1f6] text-[#2b7a86]", note: "Active faculty" },
    { label: "Fee Collection", value: "₹12.5L", icon: IndianRupee, tone: "bg-[#e5f4ec] text-[#23775a]", note: "This month" },
    { label: "Pending Fees", value: "₹2.4L", icon: Clock, tone: "bg-[#fdeee2] text-[#b4642d]", note: "Outstanding" },
];

const monthly = [
    { month: "Jul", admissions: 48, fees: 6.4 },
    { month: "Aug", admissions: 62, fees: 8.2 },
    { month: "Sep", admissions: 55, fees: 7.5 },
    { month: "Oct", admissions: 73, fees: 10.1 },
    { month: "Nov", admissions: 67, fees: 9.4 },
    { month: "Dec", admissions: 86, fees: 12.5 },
];

const courses = [
    { name: "Full Stack Development", value: 32, color: "#2485a4" },
    { name: "Data Science", value: 25, color: "#58afc0" },
    { name: "Cloud & DevOps", value: 20, color: "#2a3f66" },
    { name: "Cyber Security", value: 15, color: "#8b80c8" },
    { name: "Other Courses", value: 8, color: "#d5dfec" },
];

const admissions = [
    ["AS", "Aarav Sharma", "NT-261084", "Full Stack Development", "17 Dec 2026", "Enrolled", "bg-[#e3f1f8] text-[#1f6f8b]"],
    ["PM", "Priya Mehta", "NT-261083", "Data Science", "15 Dec 2026", "Enrolled", "bg-[#eeeafa] text-[#6f5bb0]"],
    ["RP", "Rohan Patil", "NT-261082", "Cloud & DevOps", "13 Dec 2026", "Fee pending", "bg-[#e5f4ec] text-[#23775a]"],
    ["SK", "Sneha Kulkarni", "NT-261081", "Cyber Security", "11 Dec 2026", "Enrolled", "bg-[#fdeee2] text-[#a8571f]"],
    ["IJ", "Ishaan Joshi", "NT-261080", "Full Stack Development", "9 Dec 2026", "In review", "bg-[#e3f1f8] text-[#1f6f8b]"],
];

const statusStyle = {
    Enrolled: "bg-[#e7f5ee] text-[#1f6b4c]",
    "Fee pending": "bg-[#fdf0e3] text-[#99541c]",
    "In review": "bg-[#e8f1f9] text-[#2f5f85]",
};

const tasks = [
    { title: "Follow up on overdue fees", meta: "Finance · Due today", icon: IndianRupee, tone: "bg-[#fdf0e3] text-[#b4642d]" },
    { title: "Approve new admission forms", meta: "Admissions · Due tomorrow", icon: FilePlus, tone: "bg-[#e3f1f6] text-[#2485a4]" },
    { title: "Review weekly attendance", meta: "Academics · This week", icon: CalendarCheck, tone: "bg-[#eeeafa] text-[#6f5bb0]" },
];

// Format today's date for the exported report
function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });

    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

// ---------- Small building blocks ----------
const card = "rounded-xl border border-[#e2e9ee] bg-white shadow-sm";
const axis = { axisLine: false, tickLine: false, tick: { fontSize: 11, fill: "#64798a" } };

function CardTitle({ title, subtitle }) {
    return (
        <div>
            <h2 className="text-sm font-semibold text-[#122f43]">{title}</h2>
            <p className="mt-1 text-[13px] text-[#64798a]">{subtitle}</p>
        </div>
    );
}

function Legend({ label, line }) {
    return (
        <div className="mt-2 flex items-center justify-center gap-2 text-xs text-[#506577]">
            <span className={`bg-[#2485a4] ${line ? "h-0.5 w-3" : "h-2 w-2 rounded-full"}`} />
            {label}
        </div>
    );
}

// ---------- Page ----------
const BranchOverview = () => {

    // Export all visible dashboard data as CSV
    const handleExportCSV = () => {
        const rows = [
            ["BRANCH MANAGER OVERVIEW REPORT"],
            ["Branch", "Thane Branch"],
            ["Generated on", formatToday()],

            // Branch statistics
            [],
            ["BRANCH STATISTICS"],
            ["Metric", "Value", "Additional Information"],
            ...stats.map((item) => [
                item.label,
                item.value,
                item.trend ? `${item.trend} vs. last month` : item.note || "",
            ]),

            // Monthly performance
            [],
            ["MONTHLY PERFORMANCE"],
            ["Month", "Admissions", "Fee Collection (₹ Lakhs)"],
            ...monthly.map((item) => [
                item.month,
                item.admissions,
                item.fees,
            ]),

            // Course distribution
            [],
            ["COURSE DISTRIBUTION"],
            ["Course", "Student Percentage"],
            ...courses.map((item) => [
                item.name,
                `${item.value}%`,
            ]),

            // Recent admissions
            [],
            ["RECENT ADMISSIONS"],
            ["Student Name", "Student ID", "Course", "Admission Date", "Status"],
            ...admissions.map((item) => [
                item[1],
                item[2],
                item[3],
                item[4],
                item[5],
            ]),

            // Attendance
            [],
            ["ATTENDANCE OVERVIEW"],
            ["Category", "Count"],
            ["Present", 1150],
            ["Absent", 68],
            ["Late", 27],

            // Pending tasks
            [],
            ["PENDING TASKS"],
            ["Task", "Details"],
            ...tasks.map((item) => [
                item.title,
                item.meta,
            ]),
        ];

        // Convert rows into CSV format
        const csvContent = rows
            .map((row) =>
                row
                    .map((value) =>
                        `"${String(value ?? "").replace(/"/g, '""')}"`
                    )
                    .join(",")
            )
            .join("\r\n");

        // Add BOM for correct Excel UTF-8 display
        const blob = new Blob(["\uFEFF", csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        // Download CSV file
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Branch-Manager-Overview.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Release temporary URL
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-6">
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[#2b6f86]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2485a4]" />
                        Thane Branch <span className="text-[#9aabb8]">/</span> Overview
                    </div>
                    <h1 className="mt-2 text-[28px] font-bold leading-tight tracking-tight">Branch Manager Dashboard</h1>
                    <p className="mt-1 text-[13px] text-[#64798a]">Welcome back, Tom. Here’s what’s happening at your branch.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex h-9 items-center gap-2 rounded-lg border border-[#dbe4ea] bg-white px-3 text-[13px] font-medium">
                        <Calendar size={14} /> Last 6 months <ChevronDown size={14} className="ml-2" />
                    </button>
                    <button
                        onClick={handleExportCSV}
                        className="flex h-9 items-center gap-2 rounded-lg bg-[#102a3e] px-4 text-[13px] font-semibold text-white hover:bg-[#1b3d56]"
                    >
                        <Download size={14} />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Stat cards */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map(({ label, value, icon: Icon, tone, trend, note }) => (
                    <div key={label} className={`${card} p-3.5`}>
                        <div className={`flex h-7.5 w-7.5 items-center justify-center rounded-lg ${tone}`}>
                            <Icon size={16} />
                        </div>
                        <p className="mt-2.5 text-[13px] text-[#506577]">{label}</p>
                        <p className="mt-0.5 text-[22px] font-bold leading-tight">{value}</p>
                        <p className="mt-2 flex items-center gap-1 text-xs text-[#64798a]">
                            {trend ? (
                                <>
                                    <TrendingUp size={12} className="text-[#23775a]" />
                                    <span className="font-semibold text-[#23775a]">{trend}</span> vs. last month
                                </>
                            ) : note}
                        </p>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
                <section className={`${card} p-4`}>
                    <CardTitle title="Monthly Admissions" subtitle="New enrollments over time" />
                    <div className="mt-4 h-37.5">
                        <ResponsiveContainer>
                            <AreaChart data={monthly} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="admFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#2485a4" stopOpacity={0.22} />
                                        <stop offset="100%" stopColor="#2485a4" stopOpacity={0.03} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid vertical={false} strokeDasharray="3 4" stroke="#e8eef2" />
                                <XAxis dataKey="month" {...axis} />
                                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} {...axis} />
                                <Tooltip />
                                <Area type="monotone" dataKey="admissions" name="Admissions" stroke="#2485a4" strokeWidth={2}
                                    fill="url(#admFill)" dot={{ r: 3.5, fill: "#fff", strokeWidth: 1.5 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <Legend label="Admissions" line />
                </section>

                <section className={`${card} p-4`}>
                    <CardTitle title="Fee Collection" subtitle="Monthly collections in ₹ lakhs" />
                    <div className="mt-4 h-37.5">
                        <ResponsiveContainer>
                            <BarChart data={monthly} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                                <CartesianGrid vertical={false} strokeDasharray="3 4" stroke="#e8eef2" />
                                <XAxis dataKey="month" {...axis} />
                                <YAxis domain={[0, 16]} ticks={[0, 4, 8, 12, 16]} tickFormatter={(v) => `₹${v}L`} {...axis} />
                                <Tooltip formatter={(v) => `₹${v}L`} />
                                <Bar dataKey="fees" name="Fees collected" barSize={33} radius={[3, 3, 0, 0]}>
                                    {monthly.map((m, i) => (
                                        <Cell key={m.month} fill={i === monthly.length - 1 ? "#2485a4" : "#8fc6d3"} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <Legend label="Fees collected" />
                </section>

                {/* Course distribution: left column only, as in the design */}
                <section className={`${card} p-4`}>
                    <CardTitle title="Course Distribution" subtitle="Students by course group" />
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                        <div className="relative h-25 w-25 shrink-0">
                            <PieChart width={100} height={100}>
                                <Pie data={courses} dataKey="value" innerRadius={37} outerRadius={49}
                                    startAngle={90} endAngle={-270} paddingAngle={1} stroke="none">
                                    {courses.map((c) => <Cell key={c.name} fill={c.color} />)}
                                </Pie>
                            </PieChart>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-lg font-bold leading-tight">1,245</span>
                                <span className="text-xs text-[#64798a]">Students</span>
                            </div>
                        </div>
                        <ul className="min-w-50 flex-1 text-[13px]">
                            {courses.map((c) => (
                                <li key={c.name} className="flex items-center gap-2 leading-5">
                                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                                    <span className="text-[#506577]">{c.name}</span>
                                    <span className="ml-auto font-semibold">{c.value}%</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div>

            {/* Table + side column */}
            <div className="mt-3.5 grid grid-cols-1 items-start gap-3.5 xl:grid-cols-[minmax(0,1.82fr)_minmax(0,1fr)]">
                <section className={`${card} overflow-hidden`}>
                    <div className="flex items-center justify-between px-4 py-3">
                        <CardTitle title="Recent Admissions" subtitle="Latest enrollments at your branch" />
                        <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#2b6f86] hover:underline">
                            View all <ArrowRight size={14} />
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-135 text-left text-[13px]">
                            <thead className="border-y border-[#e8eef2] bg-[#f7f9fb] text-[#506577]">
                                <tr>
                                    {["Student", "Course", "Admission date", "Status"].map((h) => (
                                        <th key={h} className="px-4 py-2.5 font-medium">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#eef2f5]">
                                {admissions.map(([initials, name, id, course, date, status, avatar]) => (
                                    <tr key={id}>
                                        <td className="px-4 py-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className={`flex h-6.5 w-6.5 items-center justify-center rounded-full text-[10px] font-bold ${avatar}`}>{initials}</span>
                                                <div>
                                                    <p className="font-semibold leading-4">{name}</p>
                                                    <p className="text-[11px] text-[#64798a]">{id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 text-[#506577]">{course}</td>
                                        <td className="whitespace-nowrap px-4 text-[#506577]">{date}</td>
                                        <td className="px-4">
                                            <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyle[status]}`}>
                                                <span className="h-1 w-1 rounded-full bg-current" />{status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <div className="space-y-3.5">
                    <section className={`${card} p-4`}>
                        <div className="flex items-start justify-between">
                            <CardTitle title="Attendance Overview" subtitle="Thu, 17 Dec, 2026" />
                            <span className="rounded-lg bg-[#e3f1f6] p-1.5 text-[#2485a4]"><CalendarCheck size={14} /></span>
                        </div>
                        <p className="mt-3 text-[22px] font-bold">
                            92.4% <span className="text-xs font-normal text-[#64798a]">present today</span>
                        </p>
                        <div className="mt-2 flex h-1.5 gap-px overflow-hidden rounded-full">
                            <span className="bg-[#2485a4]" style={{ flex: 1150 }} />
                            <span className="bg-[#dc9551]" style={{ flex: 68 }} />
                            <span className="bg-[#9b91cc]" style={{ flex: 27 }} />
                        </div>
                        <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-[#506577]">
                            {[["Present", "1,150", "bg-[#2485a4]"], ["Absent", "68", "bg-[#dc9551]"], ["Late", "27", "bg-[#9b91cc]"]].map(([l, v, c]) => (
                                <span key={l} className="flex items-center gap-1.5">
                                    <span className={`h-1.5 w-1.5 rounded-full ${c}`} />{l}
                                    <b className="text-[#122f43]">{v}</b>
                                </span>
                            ))}
                        </div>
                    </section>

                    <section className={`${card} p-4`}>
                        <div className="flex items-start justify-between">
                            <CardTitle title="Pending Tasks" subtitle="Priorities that need your attention" />
                            <span className="rounded-full bg-[#fdf0e3] px-2 py-0.5 text-[11px] font-semibold text-[#99541c]">3 open</span>
                        </div>
                        <ul className="mt-2 divide-y divide-[#eef2f5]">
                            {tasks.map(({ title, meta, icon: Icon, tone }) => (
                                <li key={title}>
                                    <label className="flex cursor-pointer items-center gap-2.5 py-2.5">
                                        <span className={`rounded-md p-1.5 ${tone}`}><Icon size={14} /></span>
                                        <span className="flex-1">
                                            <span className="block text-[13px] font-semibold leading-4">{title}</span>
                                            <span className="text-xs text-[#64798a]">{meta}</span>
                                        </span>
                                        <input type="checkbox" className="mr-2 h-3.5 w-3.5 accent-[#2485a4]" />
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-5 flex flex-wrap justify-between gap-2 border-t border-[#e2e9ee] pt-3 text-xs text-[#64798a]">
                <span>Nettech India · Institute Management System</span>
                <span>Thane Branch · 3 open tasks · Sample data</span>
            </footer>
        </div>
    );
};

export default BranchOverview;
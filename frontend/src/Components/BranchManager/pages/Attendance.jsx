const attendance = [
    { label: "Present", count: 1150, color: "bg-[#2485a4]" },
    { label: "Absent", count: 68, color: "bg-[#dc9551]" },
    { label: "Late", count: 27, color: "bg-[#9b91cc]" },
];

function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });
    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMAttendance = () => {
    const today = formatToday();
    const total = attendance.reduce((sum, a) => sum + a.count, 0);
    const presentPercent = total ? ((attendance[0].count / total) * 100).toFixed(1) : "0.0";

    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm font-medium text-[#2b6f86]">
                <span className="h-2 w-2 rounded-full bg-[#2485a4]" />
                Thane Branch <span className="text-[#9aabb8]">/</span> Attendance
            </div>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight">Attendance</h1>
            <p className="mt-1 text-sm text-[#64798a]">Thane Branch · {today}</p>

            {/* Overview card */}
            <section className="mt-4 max-w-xl rounded-xl border border-[#e2e9ee] bg-white px-5 pb-5 pt-5 shadow-sm">
                <h2 className="text-base font-semibold">Attendance Overview</h2>
                <p className="mt-1 text-sm text-[#64798a]">{today}</p>

                <p className="mt-4 flex items-baseline gap-2">
                    <span className="text-[26px] font-bold leading-none">{presentPercent}%</span>
                    <span className="text-sm text-[#64798a]">present today</span>
                </p>

                <div className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-full">
                    {attendance.map((a) => (
                        <span key={a.label} className={a.color} style={{ flex: a.count }} />
                    ))}
                </div>

                <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-[#506577]">
                    {attendance.map((a) => (
                        <span key={a.label} className="flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-full ${a.color}`} />
                            {a.label}
                            <b className="text-[#122f43]">{a.count.toLocaleString("en-IN")}</b>
                        </span>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#e2e9ee] pt-3.5 text-sm text-[#64798a]">
                <span>Nettech India · Institute Management System</span>
                <span>Thane Branch · 3 open tasks · Sample data</span>
            </footer>
        </div>
    );
};

export default BMAttendance;
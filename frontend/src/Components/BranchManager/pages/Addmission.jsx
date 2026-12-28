const students = [
    { id: "NT-261084", initials: "AS", name: "Aarav Sharma", course: "Full Stack Development", date: "28 Dec 2026", status: "Enrolled", avatar: "bg-[#e3f1f8] text-[#1f6f8b]" },
    { id: "NT-261083", initials: "PM", name: "Priya Mehta", course: "Data Science", date: "26 Dec 2026", status: "Enrolled", avatar: "bg-[#eeeafa] text-[#5f4b9c]" },
    { id: "NT-261082", initials: "RP", name: "Rohan Patil", course: "Cloud & DevOps", date: "24 Dec 2026", status: "Fee pending", avatar: "bg-[#e5f4ec] text-[#1f6b4c]" },
    { id: "NT-261081", initials: "SK", name: "Sneha Kulkarni", course: "Cyber Security", date: "22 Dec 2026", status: "Enrolled", avatar: "bg-[#fdeee2] text-[#8f4f1c]" },
    { id: "NT-261080", initials: "IJ", name: "Ishaan Joshi", course: "Full Stack Development", date: "20 Dec 2026", status: "In review", avatar: "bg-[#e3f1f8] text-[#1f6f8b]" },
    { id: "NT-261079", initials: "NR", name: "Nisha Rao", course: "Data Science", date: "18 Dec 2026", status: "Enrolled", avatar: "bg-[#eeeafa] text-[#5f4b9c]" },
];

const statusStyle = {
    Enrolled: "bg-[#e7f5ee] text-[#1f6b4c]",
    "Fee pending": "bg-[#fdf0e3] text-[#8a4b16]",
    "In review": "bg-[#e8f1f9] text-[#2f5f85]",
};

// Date
function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });
    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMAddmissions = () => {
    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm font-medium text-[#2b6f86]">
                <span className="h-2 w-2 rounded-full bg-[#2485a4]" />
                Thane Branch <span className="text-[#9aabb8]">/</span> Addmissions
            </div>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight">Addmissions</h1>
            <p className="mt-1 text-sm text-[#64798a]">Thane Branch · {formatToday()}</p>

            {/* Addmission directory */}
            <section className="mt-4 overflow-hidden rounded-xl border border-[#e2e9ee] bg-white shadow-sm">
                <div className="p-5">
                    <h2 className="text-base font-semibold">Addmission Records</h2>
                    <p className="mt-1 text-sm text-[#64798a]">{students.length} sample records for Thane</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-160 table-fixed text-left text-sm">
                        <thead className="border-y border-[#e8eef2] bg-[#f7f9fb] text-[#506577]">
                            <tr>
                                <th className="w-[28%] px-5 py-3 font-medium">Student</th>
                                <th className="w-[29%] px-5 py-3 font-medium">Course</th>
                                <th className="w-[21%] px-5 py-3 font-medium">Admission date</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eef2f5]">
                            {students.map((s) => (
                                <tr key={s.id} className="h-14.25">
                                    <td className="px-5 py-2">
                                        <div className="flex items-center gap-2.5">
                                            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${s.avatar}`}>
                                                {s.initials}
                                            </span>
                                            <div>
                                                <p className="font-semibold leading-4.5">{s.name}</p>
                                                <p className="text-xs text-[#64798a]">{s.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 text-[#506577]">{s.course}</td>
                                    <td className="px-5 text-[#506577]">{s.date}</td>
                                    <td className="px-5">
                                        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyle[s.status]}`}>
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {s.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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

export default BMAddmissions;
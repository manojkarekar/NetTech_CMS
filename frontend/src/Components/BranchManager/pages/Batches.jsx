const batches = [
    { course: "Full Stack Development", batch: 7, campus: "Thane", status: "Running", avatar: "bg-[#e3f1f8] text-[#1f6f8b]" },
    { course: "Data Science", batch: 7, campus: "Thane", source: "Walk-in", status: "Running", avatar: "bg-[#eeeafa] text-[#5f4b9c]" },
    { course: "Cloud & DevOps", batch: 6, campus: "Thane", source: "Referral", status: "Running", avatar: "bg-[#e5f4ec] text-[#1f6b4c]" },
    { course: "Cyber Security", batch: 6, campus: "Thane", source: "Referral", status: "Stopped", avatar: "bg-[#e5f4ec] text-[#1f6b4c]" },
    { course: "Other Courses", batch: 6, campus: "Thane", source: "Referral", status: "Running", avatar: "bg-[#e5f4ec] text-[#1f6b4c]" },
];

// Can change to "Active" according to the figma design
const statusStyle = {
    "Running": "bg-[#e7f5ee] text-[#1f6b4c]",
    "Stopped": "bg-[#fee2e2] text-[#991b1b]",
    "In review": "bg-[#e8f1f9] text-[#2f5f85]",
};

// Date
function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });
    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMBatches = () => {
    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm font-medium text-[#2b6f86]">
                <span className="h-2 w-2 rounded-full bg-[#2485a4]" />
                Thane Branch <span className="text-[#9aabb8]">/</span> Batches
            </div>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight">Batches</h1>
            <p className="mt-1 text-sm text-[#64798a]">Thane Branch · {formatToday()}</p>

            {/* Leads Overview */}
            <section className="mt-4 overflow-hidden rounded-xl border border-[#e2e9ee] bg-white shadow-sm">
                <div className="p-5">
                    <h2 className="text-base font-semibold">Batches Overview</h2>
                    <p className="mt-1 text-sm text-[#64798a]">Sample data for Thane Branch</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-160 table-fixed text-left text-sm">
                        <thead className="border-y border-[#e8eef2] bg-[#f7f9fb] text-[#506577]">
                            <tr>
                                <th className="w-[28%] px-5 py-3 font-medium">Course group</th>
                                <th className="w-[29%] px-5 py-3 font-medium">Running batches</th>
                                <th className="w-[21%] px-5 py-3 font-medium">Campus</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eef2f5]">
                            {batches.map((s) => (
                                <tr key={s.id} className="h-14.25">
                                    <td className="px-5 py-2">
                                        <div className="flex items-center gap-2.5">
                                            <div>
                                                <p className="font-semibold leading-4.5">{s.course}</p>
                                                {/* <p className="text-xs text-[#64798a]">{s.id}</p> */}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 text-[#506577]">{s.batch}</td>
                                    <td className="px-5 text-[#506577]">{s.campus}</td>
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

export default BMBatches;
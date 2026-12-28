import { Calendar, ChevronDown, Download } from "lucide-react";

// Sample monthly branch report data
const reports = [
    { month: "Dec", admissions: 86, fee_collection: "₹12.5L" },
    { month: "Nov", admissions: 67, fee_collection: "₹9.4L" },
    { month: "Oct", admissions: 73, fee_collection: "₹10.1L" },
    { month: "Sept", admissions: 55, fee_collection: "₹7.5L" },
    { month: "Aug", admissions: 62, fee_collection: "₹8.2L" },
    { month: "July", admissions: 48, fee_collection: "₹6.4L" },
];

// Date
function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });

    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMReports = () => {

    // Export monthly report data as CSV
    const handleExportCSV = () => {
        const rows = [
            ["Month", "Admissions", "Fee Collection"],

            ...reports.map((item) => [
                item.month,
                item.admissions,
                item.fee_collection,
            ]),
        ];

        // Convert rows into CSV format
        const csvContent = rows
            .map((row) =>
                row
                    .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
                    .join(",")
            )
            .join("\r\n");

        // Add BOM so Excel reads UTF-8 characters correctly
        const blob = new Blob(["\uFEFF", csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        // Create and download the CSV file
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Branch-Manager-Report.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Release the temporary URL
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">

            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[#2b6f86]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2485a4]" />
                        Thane Branch
                        <span className="text-[#9aabb8]">/</span>
                        Reports
                    </div>

                    <h1 className="mt-2 text-[28px] font-bold leading-tight tracking-tight">
                        Reports
                    </h1>

                    <p className="mt-1 text-sm text-[#64798a]">
                        Thane Branch · {formatToday()}
                    </p>
                </div>

                <div className="flex gap-2">
                    <button className="flex h-9 items-center gap-2 rounded-lg border border-[#dbe4ea] bg-white px-3 text-[13px] font-medium">
                        <Calendar size={14} />
                        Last 6 months
                        <ChevronDown size={14} className="ml-2" />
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

            {/* Reports Overview */}
            <section className="mt-4 overflow-hidden rounded-xl border border-[#e2e9ee] bg-white shadow-sm">
                <div className="p-5">
                    <h2 className="text-base font-semibold">
                        Monthly branch report
                    </h2>

                    <p className="mt-1 text-sm text-[#64798a]">
                        Sample data for Thane Branch
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-160 table-fixed text-left text-sm">
                        <thead className="border-y border-[#e8eef2] bg-[#f7f9fb] text-[#506577]">
                            <tr>
                                <th className="w-[28%] px-5 py-3 font-medium">
                                    Month
                                </th>

                                <th className="w-[29%] px-5 py-3 font-medium">
                                    Admissions
                                </th>

                                <th className="w-[21%] px-5 py-3 font-medium">
                                    Fee collection
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#eef2f5]">
                            {reports.map((s) => (
                                <tr key={s.month} className="h-14.25">
                                    <td className="px-5 py-2">
                                        <p className="font-semibold leading-4.5">
                                            {s.month}
                                        </p>
                                    </td>

                                    <td className="px-5 text-[#506577]">
                                        {s.admissions}
                                    </td>

                                    <td className="px-5 text-[#506577]">
                                        {s.fee_collection}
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

export default BMReports;
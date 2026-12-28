import { useState } from "react";

function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });
    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMSettings = () => {
    const [showSummary, setShowSummary] = useState(true);

    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm font-medium text-[#2b6f86]">
                <span className="h-2 w-2 rounded-full bg-[#2485a4]" />
                Thane Branch <span className="text-[#9aabb8]">/</span> Settings
            </div>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight">Settings</h1>
            <p className="mt-1 text-sm text-[#64798a]">Thane Branch · {formatToday()}</p>

            {/* Preferences card */}
            <section className="mt-4 max-w-xl rounded-xl border border-[#e2e9ee] bg-white px-5 pb-6 pt-5 shadow-sm">
                <h2 className="text-base font-semibold">Workspace preferences</h2>
                <p className="mt-1 text-sm text-[#64798a]">Changes apply to this preview session only.</p>

                <div className="mt-4 border-t border-[#e8eef2] py-4 text-sm">
                    <span className="font-semibold">Manager:</span> Rahul Patil · Thane Branch
                </div>

                <label className="flex cursor-pointer items-center gap-3 border-t border-[#e8eef2] pt-3 text-sm">
                    <input
                        type="checkbox"
                        checked={showSummary}
                        onChange={(e) => setShowSummary(e.target.checked)}
                        className="h-4 w-4 shrink-0 accent-[#1f5f78]"
                    />
                    Include a summary in the dashboard footer
                </label>
            </section>

            {/* Footer */}
            <footer className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#e2e9ee] pt-3.5 text-sm text-[#64798a]">
                <span>Nettech India · Institute Management System</span>
                {showSummary && <span>Thane Branch · 3 open tasks · Sample data</span>}
            </footer>
        </div>
    );
};

export default BMSettings;
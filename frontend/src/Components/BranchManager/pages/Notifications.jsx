import { FilePlus, Wallet, CalendarCheck } from "lucide-react";

const notifications = [
    { id: 1, icon: FilePlus, title: "New admission received", message: "Aarav Sharma enrolled in Full Stack Development.", time: "Today" },
    { id: 2, icon: Wallet, title: "Fee follow-up reminder", message: "₹2.4L in outstanding fees for Thane.", time: "Today" },
    { id: 3, icon: CalendarCheck, title: "Weekly attendance is ready", message: "Review the latest attendance figures for Thane.", time: "Yesterday" },
];

function formatToday() {
    const d = new Date();
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const month = d.toLocaleDateString("en-US", { month: "short" });
    return `${weekday}, ${d.getDate()} ${month}, ${d.getFullYear()}`;
}

const BMNotifications = () => {
    const handleMarkAllRead = () => {
        // TODO: call your API here
    };

    return (
        <div className="min-h-full bg-[#f2f6f9] p-4 text-[#122f43] sm:p-7">
            {/* Header */}
            <div className="flex items-center gap-2 text-sm font-medium text-[#2b6f86]">
                <span className="h-2 w-2 rounded-full bg-[#2485a4]" />
                Thane Branch <span className="text-[#9aabb8]">/</span> Notifications
            </div>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight">Notifications</h1>
            <p className="mt-1 text-sm text-[#64798a]">Thane Branch · {formatToday()}</p>

            {/* Notification card */}
            <section className="mt-4 max-w-167.75 overflow-hidden rounded-xl border border-[#e2e9ee] bg-white shadow-sm">
                <div className="flex items-start justify-between gap-4 px-5 pb-4 pt-5">
                    <div>
                        <h2 className="text-base font-semibold">Branch notifications</h2>
                        <p className="mt-1 text-sm text-[#64798a]">Updates on admissions, fees, and attendance</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleMarkAllRead}
                        className="h-11 shrink-0 rounded-lg border border-[#dbe4ea] bg-white px-3.5 text-sm font-semibold text-[#2f475a] hover:bg-[#f7f9fb]"
                    >
                        Mark all read
                    </button>
                </div>

                <ul className="divide-y divide-[#e8eef2]">
                    {notifications.map(({ id, icon: Icon, title, message, time }) => (
                        <li key={id} className="flex items-start gap-3 px-4 py-2.5">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e8f2f8] text-[#2b6f86]">
                                <Icon size={16} />
                            </span>
                            <div>
                                <h3 className="text-sm font-semibold leading-5">{title}</h3>
                                <p className="mt-0.5 text-sm leading-5 text-[#506577]">{message}</p>
                                <p className="mt-1 text-sm leading-5 text-[#64798a]">{time}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Footer */}
            <footer className="mt-6 flex flex-wrap justify-between gap-2 border-t border-[#e2e9ee] pt-3.5 text-sm text-[#64798a]">
                <span>Nettech India · Institute Management System</span>
                <span>Thane Branch · 3 open tasks · Sample data</span>
            </footer>
        </div>
    );
};

export default BMNotifications;
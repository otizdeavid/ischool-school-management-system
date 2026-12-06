
import { NavLink, useParams } from "react-router-dom";
import schoolLogo from "../../assets/klassnova-logo.webp";

const navigationGroups = [
    {
        title: "MAIN MENU",
        items: [
            { label: "Dashboard", path: "", active: true },
        ],
    },
    {
        title: "ACADEMIC MANAGEMENT",
        items: [
            { label: "Academic Sessions" },
            { label: "Classes & Class Arms" },
            { label: "Subjects" },
            { label: "Timetable" },
        ],
    },
    {
        title: "PEOPLE MANAGEMENT",
        items: [
            { label: "Students" },
            { label: "Teachers" },
            { label: "Parents & Guardians" },
            { label: "Staff Accounts" },
        ],
    },
    {
        title: "ACADEMIC OPERATIONS",
        items: [
            { label: "Attendance" },
            { label: "Assessment & Results" },
            { label: "Result PIN Management" },
        ],
    },
    {
        title: "FINANCE",
        items: [
            { label: "Fee Structure" },
            { label: "Invoices & Payments" },
            { label: "Financial Reports" },
        ],
    },
    {
        title: "ADMINISTRATION",
        items: [
            { label: "School Profile" },
            { label: "Users & Permissions" },
            { label: "Announcements" },
            { label: "Settings" },
        ],
    },
];

function Sidebar({ isOpen, onClose }) {
    const { schoolId } = useParams();

    const dashboardPath = `/school/${schoolId}`;
    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex h-screen w-64 shrink-0 flex-col
                    bg-[#08266F] text-white
                    transition-transform duration-300
                    lg:sticky lg:top-0 lg:z-30
                    ${isOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                {/* Brand */}
                <div className="flex h-24 shrink-0 items-center justify-center border-b border-white/15 px-4 sm:px-5">
                    <img
                        src={schoolLogo}
                        alt="KlassNova"
                        className="max-h-14 w-full max-w-[205px] object-contain"
                    />
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
                    {navigationGroups.map((group) => (
                        <div key={group.title}>
                            <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.12em] text-blue-200/80">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) =>
                                    item.path ? (
                                        <NavLink
                                            key={item.label}
                                            to={item.label === "Dashboard" ? dashboardPath : item.path}
                                            end
                                            onClick={onClose}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                                    ? "border-[#FF8500] bg-white text-[#08266F]"
                                                    : "border-transparent text-blue-50 hover:bg-white/10"
                                                }`
                                            }
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {item.label}
                                        </NavLink>
                                    ) : (
                                        <div
                                            key={item.label}
                                            title="This module will be activated during implementation."
                                            className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm text-blue-100/60"
                                        >
                                            <span className="flex items-center gap-3">
                                                <span className="h-1.5 w-1.5 rounded-full bg-blue-300/50" />
                                                {item.label}
                                            </span>

                                            <span className="text-[9px] font-medium uppercase tracking-wide text-blue-200/50">
                                                Soon
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="shrink-0 border-t border-white/15 px-5 py-4">
                    <p className="text-xs font-medium text-white">
                        KlassNova
                    </p>
                    <p className="mt-1 text-[11px] text-blue-200/70">
                        School Management System
                    </p>
                    <p className="mt-3 text-[10px] text-blue-200/50">
                        School Administration
                    </p>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;

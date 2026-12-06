

import { NavLink } from "react-router-dom";

const navigationGroups = [
    {
        title: "PLATFORM",
        items: [
            {
                label: "Overview",
                path: "/platform",
                end: true,
            },
        ],
    },
    {
        title: "APPLICATION MANAGEMENT",
        items: [
            {
                label: "Demo Applications",
                path: "/platform/demo-applications",
            },
            {
                label: "School Registrations",
                path: "/platform/school-registrations",
            },
        ],
    },
    {
        title: "SCHOOL MANAGEMENT",
        items: [
            {
                label: "Registered Schools",
            },
            {
                label: "User Management",
            },
        ],
    },
    {
        title: "PLATFORM MONITORING",
        items: [
            {
                label: "Activity & Audit Logs",
            },
            {
                label: "Platform Settings",
            },
        ],
    },
];

function PlatformSidebar({ isOpen, onClose }) {
    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex h-screen w-64 shrink-0 flex-col
                    border-r border-slate-200
                    bg-white text-slate-700
                    transition-transform duration-300
                    lg:sticky lg:top-0 lg:z-30
                    ${
                        isOpen
                            ? "translate-x-0"
                            : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                {/* Platform brand */}
                <div className="flex h-20 shrink-0 items-center border-b border-slate-200 px-6">
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[#08266F]">
                            AulaForge
                        </h1>

                        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-slate-400">
                            Platform Administration
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
                    {navigationGroups.map((group) => (
                        <div key={group.title}>
                            <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.12em] text-slate-400">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) =>
                                    item.path ? (
                                        <NavLink
                                            key={item.label}
                                            to={item.path}
                                            end={item.end}
                                            onClick={onClose}
                                            className={({ isActive }) =>
                                                `flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-2.5 text-sm font-medium transition-colors ${
                                                    isActive
                                                        ? "border-[#FF8500] bg-blue-50 text-[#08266F]"
                                                        : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-[#08266F]"
                                                }`
                                            }
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                            {item.label}
                                        </NavLink>
                                    ) : (
                                        <div
                                            key={item.label}
                                            title="This section will be implemented in a later phase."
                                            className="flex cursor-not-allowed items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-400"
                                        >
                                            <span className="flex items-center gap-3">
                                                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                                                {item.label}
                                            </span>

                                            <span className="text-[9px] font-medium uppercase tracking-wide">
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
                <div className="shrink-0 border-t border-slate-200 px-5 py-4">
                    <p className="text-xs font-semibold text-slate-700">
                        AulaForge
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                        KlassNova Platform
                    </p>

                    <p className="mt-3 text-[10px] text-slate-400">
                        Super Administration
                    </p>
                </div>
            </aside>
        </>
    );
}

export default PlatformSidebar;

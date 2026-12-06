
import { useParams } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const overviewItems = [
    {
        label: "Total Students",
        value: "—",
        description: "Student records not connected",
        icon: "users",
    },
    {
        label: "Total Teachers",
        value: "—",
        description: "Teacher records not connected",
        icon: "graduation",
    },
    {
        label: "Total Classes",
        value: "—",
        description: "Academic setup required",
        icon: "book",
    },
    {
        label: "Registered Parents",
        value: "—",
        description: "Parent records not connected",
        icon: "parents",
    },
];

const setupItems = [
    {
        number: "01",
        title: "School Profile",
        description:
            "Review your school's identity, contact information and educational levels.",
        status: "Available",
        href: "#school-profile",
    },
    {
        number: "02",
        title: "Academic Structure",
        description:
            "Create academic sessions, terms, classes, class arms and subjects.",
        status: "Upcoming",
        href: "#academic-setup",
    },
    {
        number: "03",
        title: "People Management",
        description:
            "Register students, teachers, parents and assign their school responsibilities.",
        status: "Upcoming",
        href: "#people-management",
    },
];

const educationLevelLabels = {
    nursery: "Nursery",
    primary: "Primary",
    jss: "Junior Secondary",
    sss: "Senior Secondary",
};

function Icon({ name, className = "h-5 w-5" }) {
    const common = {
        className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        viewBox: "0 0 24 24",
        "aria-hidden": true,
    };

    const paths = {
        users: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
        graduation: (
            <>
                <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                <path d="M6 12v5c3.5 3 8.5 3 12 0v-5M22 10v6" />
            </>
        ),
        book: (
            <>
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
            </>
        ),
        parents: (
            <>
                <circle cx="9" cy="8" r="3" />
                <circle cx="17" cy="9" r="2" />
                <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 16a4 4 0 0 1 5 4" />
            </>
        ),
        arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
        school: (
            <>
                <path d="m3 10 9-7 9 7v10H3V10Z" />
                <path d="M9 20v-6h6v6M7 10h.01M12 10h.01M17 10h.01" />
            </>
        ),
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 11h18" />
            </>
        ),
        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),
    };

    return <svg {...common}>{paths[name]}</svg>;
}

function DashBoard() {
    const { schoolId } = useParams();

    const { user, profile, schoolMemberships } = useAuth();

    // Resolve the active school from the current route.
    const membership = schoolMemberships.find(
        (item) =>
            item.school_id === schoolId &&
            item.status === "active" &&
            item.school?.status === "active"
    );

    const school = membership?.school ?? null;

    const displayName =
        profile?.full_name?.trim() ||
        user?.user_metadata?.full_name?.trim() ||
        user?.email?.split("@")[0] ||
        "Administrator";

    const firstName = displayName.split(/\s+/)[0];

    const schoolLocation = [
        school?.city,
        school?.state,
        school?.country,
    ]
        .filter(Boolean)
        .join(", ");

    const educationLevels = (
        school?.education_levels ?? []
    ).map(
        (level) => educationLevelLabels[level] || level
    );

    return (
        <div className="mx-auto w-full max-w-7xl space-y-7">
            {/* Welcome section */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        SCHOOL ADMINISTRATION
                    </p>

                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#08266F] sm:text-3xl">
                        Welcome, {firstName}
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        Manage your school's activities from one central workspace.
                    </p>

                    {school?.name && (
                        <p className="mt-2 text-sm font-semibold text-slate-700">
                            {school.name}
                        </p>
                    )}
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    {school ? "Active school account" : "School information unavailable"}
                </span>
            </section>

            {/* Overview cards */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-slate-800">
                        School Overview
                    </h2>

                    <span className="text-xs text-slate-400">
                        Student and staff statistics coming soon
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {overviewItems.map((item) => (
                        <article
                            key={item.label}
                            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-500">
                                    {item.label}
                                </p>

                                <div className="rounded-lg bg-blue-50 p-2 text-[#08266F]">
                                    <Icon name={item.icon} />
                                </div>
                            </div>

                            <h3 className="mt-4 text-3xl font-bold text-[#08266F]">
                                {item.value}
                            </h3>

                            <p className="mt-2 text-xs text-slate-400">
                                {item.description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Main dashboard content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Setup section */}
                <section className="space-y-4 xl:col-span-2">
                    <div>
                        <h2 className="text-lg font-bold text-[#08266F]">
                            Get your school started
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Complete these essential steps to prepare your
                            school for daily operations.
                        </p>
                    </div>

                    {setupItems.map((item) => (
                        <article
                            key={item.number}
                            id={
                                item.number === "02"
                                    ? "academic-setup"
                                    : item.number === "03"
                                      ? "people-management"
                                      : undefined
                            }
                            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                        >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-[#08266F]">
                                {item.number}
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-semibold text-slate-800">
                                        {item.title}
                                    </h3>

                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                                        {item.status}
                                    </span>
                                </div>

                                <p className="mt-1 text-sm leading-6 text-slate-500">
                                    {item.description}
                                </p>
                            </div>

                            {item.number === "01" ? (
                                <a
                                    href={item.href}
                                    className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#08266F] hover:text-[#FF8500]"
                                >
                                    View details
                                    <Icon name="arrow" className="h-4 w-4" />
                                </a>
                            ) : (
                                <span className="shrink-0 text-xs font-medium text-slate-400">
                                    Coming next
                                </span>
                            )}
                        </article>
                    ))}
                </section>

                {/* Right column */}
                <aside className="space-y-6">
                    <section
                        id="school-profile"
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                        <div className="flex items-center gap-2">
                            <Icon name="school" className="h-5 w-5 text-[#FF8500]" />

                            <h2 className="font-semibold text-slate-800">
                                School Information
                            </h2>
                        </div>

                        {school ? (
                            <div className="mt-5 space-y-4">
                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        School name
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-slate-800">
                                        {school.name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        School code
                                    </p>

                                    <p className="mt-1 text-sm font-semibold tracking-wide text-[#08266F]">
                                        {school.school_code || "Not assigned"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        Location
                                    </p>

                                    <p className="mt-1 text-sm text-slate-700">
                                        {schoolLocation || "Not provided"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        Educational levels
                                    </p>

                                    {educationLevels.length > 0 ? (
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {educationLevels.map((level) => (
                                                <span
                                                    key={level}
                                                    className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#08266F]"
                                                >
                                                    {level}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="mt-1 text-sm text-slate-500">
                                            Not configured
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        School email
                                    </p>

                                    <p className="mt-1 break-all text-sm text-slate-700">
                                        {school.email || "Not provided"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                                        Phone number
                                    </p>

                                    <p className="mt-1 text-sm text-slate-700">
                                        {school.phone || "Not provided"}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-5 rounded-lg bg-slate-50 p-4">
                                <p className="text-sm font-semibold text-slate-700">
                                    School information is unavailable.
                                </p>

                                <p className="mt-2 text-xs leading-5 text-slate-500">
                                    We couldn't find the active school
                                    membership associated with this workspace.
                                </p>
                            </div>
                        )}
                    </section>

                    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-2">
                            <Icon name="calendar" className="h-5 w-5 text-[#FF8500]" />

                            <h2 className="font-semibold text-slate-800">
                                Academic Calendar
                            </h2>
                        </div>

                        <div className="mt-5 flex items-start gap-3">
                            <div className="rounded-lg bg-orange-50 p-2 text-[#FF8500]">
                                <Icon name="clock" />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-slate-700">
                                    No academic session configured
                                </p>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Your current academic session and term
                                    will appear here after academic setup.
                                </p>
                            </div>
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}

export default DashBoard;

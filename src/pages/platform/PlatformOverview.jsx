import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getPlatformOverviewStats } from "../../services/platformOverviewService";

const overviewCards = [
    {
        key: "pendingDemos",
        title: "Pending Demo Applications",
        description: "Awaiting platform review",
    },
    {
        key: "pendingRegistrations",
        title: "Pending Registrations",
        description: "Awaiting platform review",
    },
    {
        key: "activeSchools",
        title: "Active Schools",
        description: "Currently onboarded",
    },
    {
        key: "approvedApplications",
        title: "Approved Applications",
        description: "Approved by the platform",
    },
];

const INITIAL_STATS = {
    pendingDemos: 0,
    pendingRegistrations: 0,
    activeSchools: 0,
    approvedApplications: 0,
};

function PlatformOverview() {
    const [stats, setStats] = useState(INITIAL_STATS);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadStats = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const result = await getPlatformOverviewStats();
            setStats(result);
        } catch (err) {
            console.error("Unable to load platform overview:", err);
            setError("Unable to load platform statistics. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        async function fetchInitialStats() {
            try {
                const result = await getPlatformOverviewStats();

                if (isMounted) {
                    setStats(result);
                }
            } catch (err) {
                console.error(
                    "Unable to load platform overview:",
                    err,
                );

                if (isMounted) {
                    setError(
                        "Unable to load platform statistics. Please try again.",
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchInitialStats();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <div className="mx-auto w-full max-w-7xl space-y-8">
            <section>
                <p className="text-sm font-medium text-[#FF8500]">
                    PLATFORM CONTROL CENTRE
                </p>

                <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                    Welcome to AulaForge
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Manage iSchool.ng applications, oversee school onboarding
                    and monitor platform operations from one central workspace.
                </p>
            </section>

            <section>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-semibold text-slate-800">
                            Platform Overview
                        </h2>

                        <p className="mt-1 text-xs text-slate-500">
                            A summary of platform activity.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadStats}
                        disabled={loading}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                        {loading ? "Refreshing..." : "Refresh"}
                    </button>
                </div>

                {error && (
                    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={loadStats}
                            className="font-semibold underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {overviewCards.map((card) => (
                        <article
                            key={card.key}
                            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                        >
                            <p className="text-sm font-medium text-slate-500">
                                {card.title}
                            </p>

                            <p className="mt-4 text-3xl font-bold text-[#08266F]">
                                {loading ? "…" : stats[card.key]}
                            </p>

                            <p className="mt-2 text-xs text-slate-400">
                                {card.description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-base font-semibold text-slate-800">
                    Application Management
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Review demo requests and school registration applications
                    submitted through the public iSchool.ng website.
                </p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <Link
                        to="/platform/demo-applications"
                        className="group block h-full rounded-lg border border-slate-200 bg-white p-5 transition hover:border-[#08266F]/30 hover:bg-slate-50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08266F]"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-sm font-semibold text-slate-800 transition group-hover:text-[#08266F]">
                                Demo Applications
                            </h3>

                            <span
                                aria-hidden="true"
                                className="text-lg text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#08266F]"
                            >
                                →
                            </span>
                        </div>

                        <p className="mt-2 text-xs leading-5 text-slate-500">
                            Evaluate schools requesting a 14-day demonstration
                            of iSchool.ng.
                        </p>
                    </Link>

                    <Link
                        to="/platform/school-registrations"
                        className="group block h-full rounded-lg border border-slate-200 bg-white p-5 transition hover:border-[#08266F]/30 hover:bg-slate-50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08266F]"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="text-sm font-semibold text-slate-800 transition group-hover:text-[#08266F]">
                                School Registrations
                            </h3>

                            <span
                                aria-hidden="true"
                                className="text-lg text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#08266F]"
                            >
                                →
                            </span>
                        </div>

                        <p className="mt-2 text-xs leading-5 text-slate-500">
                            Review schools applying to become registered
                            iSchool.ng customers.
                        </p>
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default PlatformOverview;

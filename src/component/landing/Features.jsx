


import { useEffect, useRef, useState } from "react";

const features = [
    {
        number: "01",
        title: "Multi-School Management",
        description:
            "Manage multiple independent schools on one platform. Every school gets its own administrative environment, users and academic records.",
        icon: "building",
        featured: true,
        highlights: ["Independent school accounts", "Isolated school records"],
    },
    {
        number: "02",
        title: "Scratch Card PIN Result Checking",
        description:
            "Give students and parents secure access to published results using school-issued scratch card PINs, with up to three successful checks.",
        icon: "key",
        featured: true,
        highlights: ["Three successful checks", "Download and print PDF results"],
    },
    {
        number: "03",
        title: "Role-Based User Portals",
        description:
            "Dedicated access for Super Admins, school Admins, Teachers, Students and Parents, with permissions suited to each responsibility.",
        icon: "users",
    },
    {
        number: "04",
        title: "Student & Academic Management",
        description:
            "Organise student profiles, classes, subjects, academic sessions and attendance records in one connected environment.",
        icon: "graduation",
    },
    {
        number: "05",
        title: "Results & Performance",
        description:
            "Manage assessment scores, grading structures, result preparation and controlled academic result publication.",
        icon: "chart",
    },
    {
        number: "06",
        title: "School Communication",
        description:
            "Bring school administrators, teachers, students and parents closer through a more connected school experience.",
        icon: "message",
    },
];

function FeatureIcon({ name }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
    };

    return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
            {name === "building" && (
                <>
                    <path d="M3 21h18" />
                    <path d="M5 21V7l7-4 7 4v14" />
                    <path d="M9 21v-4h6v4" />
                    <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01" />
                </>
            )}

            {name === "key" && (
                <>
                    <circle cx="8" cy="15" r="5" />
                    <path d="m11.5 11.5 9-9" />
                    <path d="m17 6 2 2" />
                    <path d="m14 9 2 2" />
                </>
            )}

            {name === "users" && (
                <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="10" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </>
            )}

            {name === "graduation" && (
                <>
                    <path d="m2 10 10-5 10 5-10 5-10-5Z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    <path d="M22 10v6" />
                </>
            )}

            {name === "chart" && (
                <>
                    <path d="M3 3v18h18" />
                    <path d="m8 14 4-4 4 3 5-7" />
                </>
            )}

            {name === "message" && (
                <>
                    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </>
            )}
        </svg>
    );
}

function Features() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.12 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="features"
            ref={sectionRef}
            className="scroll-mt-24 w-full min-w-0 bg-[#F5F7FB] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
            <div
                className={`mx-auto w-full min-w-0 max-w-7xl transition-all duration-700 ease-out motion-reduce:transition-none ${isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                    }`}
            >
                {/* Section introduction */}
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <span className="mb-4 inline-block text-sm font-bold uppercase tracking-[0.18em] text-[#FF8500]">
                        Powerful Features
                    </span>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#08266F] sm:text-4xl lg:text-5xl">
                        Everything your school needs.
                        <span className="block">One connected platform.</span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Simplifying school administration, strengthening
                        academic management and making results more accessible.
                    </p>
                </div>

                {/* Feature cards */}
                <div className="grid w-full min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
                    {features.map((feature) => (
                        <article
                            key={feature.number}
                            className={`group min-w-0 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8500] hover:shadow-lg hover:shadow-slate-900/5 sm:p-9 ${feature.featured
                                    ? "border-slate-200 bg-white"
                                    : "border-slate-200/80 bg-white"
                                }`}
                        >
                            <div className="mb-7 flex items-center justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-[#08266F] transition-colors duration-300 group-hover:bg-orange-50 group-hover:text-[#FF8500]">
                                    <FeatureIcon name={feature.icon} />
                                </div>

                                <span className="text-sm font-semibold tracking-wider text-[#FF8500]">
                                    {feature.number}
                                </span>
                            </div>

                            <h3 className="break-words text-xl font-bold leading-snug text-[#08266F] sm:text-2xl">
                                {feature.title}
                            </h3>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                                {feature.description}
                            </p>

                            {feature.highlights && (
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {feature.highlights.map((highlight) => (
                                        <span
                                            key={highlight}
                                            className="rounded-full bg-[#F5F7FB] px-3 py-2 text-xs font-medium text-[#08266F]"
                                        >
                                            {highlight}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Features;

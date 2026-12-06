
import { useEffect, useRef, useState } from "react";

const highlights = [
    {
        number: "01",
        title: "Innovation",
        description:
            "Transforming traditional school management through smart digital solutions that make everyday educational activities simpler, more flexible and efficient.",
        icon: (
            <>
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M15.09 14a6 6 0 1 0-6.18 0c.53.37.91.95.91 1.58V16h4.36v-.42c0-.63.38-1.21.91-1.58Z" />
            </>
        ),
    },
    {
        number: "02",
        title: "Connection",
        description:
            "Bringing school owners, administrators, teachers, students and parents together in one connected platform for better communication and collaboration.",
        icon: (
            <>
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
    },
    {
        number: "03",
        title: "Efficiency",
        description:
            "Reducing paperwork, repetitive tasks and administrative bottlenecks, giving schools more time to focus on teaching, learning and institutional growth.",
        icon: (
            <>
                <path d="M12 3v3" />
                <path d="M12 18v3" />
                <path d="m4.93 4.93 2.12 2.12" />
                <path d="m16.95 16.95 2.12 2.12" />
                <path d="M3 12h3" />
                <path d="M18 12h3" />
                <path d="m4.93 19.07 2.12-2.12" />
                <path d="m16.95 7.05 2.12-2.12" />
                <circle cx="12" cy="12" r="4" />
            </>
        ),
    },
    {
        number: "04",
        title: "Security",
        description:
            "Putting student safety, data privacy and controlled access at the heart of school management to promote a safer and more accountable learning environment.",
        icon: (
            <>
                <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
    },
];

function About() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(() => {
        if (typeof window === "undefined") return true;

        const prefersReducedMotion =
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const supportsIntersectionObserver =
            "IntersectionObserver" in window;

        return prefersReducedMotion || !supportsIntersectionObserver;
    });

    useEffect(() => {
        if (isVisible) return;

        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, [isVisible]);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="scroll-mt-24 w-full min-w-0 bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
            <div
                className={`mx-auto w-full min-w-0 max-w-7xl transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                    }`}
            >
                <div className="mx-auto mb-14 w-full max-w-2xl text-center">
                    <span className="mb-4 inline-block text-sm font-bold uppercase tracking-[0.18em] text-[#FF8500]">
                        About iSchool.ng
                    </span>

                    <h2 className="break-words text-3xl font-bold leading-tight tracking-tight text-[#08266F] sm:text-4xl lg:text-5xl">
                        Innovation for a smarter school experience.
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Built on four principles that make school management
                        simpler, more connected, efficient and secure.
                    </p>
                </div>

                <div className="grid w-full min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {highlights.map((item) => (
                        <article
                            key={item.number}
                            className="group min-w-0 rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-[#FF8500] hover:shadow-lg hover:shadow-slate-900/5 sm:p-7"
                        >
                            <div className="mb-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-[#08266F] transition-colors duration-300 group-hover:bg-orange-50 group-hover:text-[#FF8500]">
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    {item.icon}
                                </svg>
                            </div>

                            <span className="text-xs font-semibold tracking-wider text-[#FF8500]">
                                {item.number}
                            </span>

                            <h3 className="mt-2 break-words text-xl font-bold leading-snug text-[#08266F]">
                                {item.title}
                            </h3>

                            <p className="mt-3 break-words text-sm leading-7 text-slate-500">
                                {item.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mx-auto mt-16 w-full max-w-3xl border-t border-slate-200 pt-10 text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8500]">
                        Our Vision
                    </span>

                    <h3 className="mt-4 break-words text-2xl font-bold leading-relaxed tracking-tight text-[#08266F] sm:text-3xl">
                        To make school management smarter, education more
                        connected and the school experience better for everyone.
                    </h3>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                        We envision a future where technology simplifies school
                        administration, empowers educators and creates a safer,
                        more supportive environment for every learner.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;

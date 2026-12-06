


import { Link } from "react-router-dom";

function Hero() {
    return (
        <section
            id="home"
            className="flex min-h-[calc(100svh-5rem)] items-center justify-center bg-white px-5 pb-16 pt-20 sm:px-8 lg:px-10"
        >
            <div className="mx-auto w-full max-w-5xl text-center">

                {/* Introductory label */}
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#75C83D]" />
                    <span className="text-xs font-semibold tracking-wide text-[#08266F] sm:text-sm">
                        A smarter way to manage your school
                    </span>
                </div>

                {/* Main heading */}
                <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[#08266F] sm:text-5xl md:text-6xl lg:text-7xl">
                    Smarter School Management for{" "}
                    <span className="text-[#FF8500]">
                        Brighter Nigeria.
                    </span>
                </h1>

                {/* Supporting description */}
                <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                    Track, manage and improve academic performance with ease
                    — all in one powerful platform designed to fit your
                    school's needs.
                </p>

                {/* Call-to-action buttons */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">


                    <Link
                        to="/get-started"
                        className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-lg border border-[#FF8500] bg-[#FF8500] px-8 py-4 text-sm font-bold text-white shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-[#08266F] hover:bg-[#08266F] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08266F] sm:w-auto sm:min-w-52"
                    >
                        Register Your School

                        <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>

                    <Link
                        to="/login"
                        className="inline-flex min-h-14 w-full items-center justify-center rounded-lg border border-[#08266F] bg-white px-8 py-4 text-sm font-bold text-[#08266F] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#08266F] hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08266F] sm:w-auto sm:min-w-44"
                    >
                        Login
                    </Link>


                </div>

                {/* Supporting note */}
                <p className="mt-7 text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
                    One platform. Every school operation. Better outcomes.
                </p>
            </div>
        </section>
    );
}

export default Hero;

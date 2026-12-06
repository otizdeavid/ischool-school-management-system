


import { Link } from "react-router-dom";

function AccessDenied() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F7FB] px-4">
            <section className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-8 text-center">
                <div className="mb-4 text-4xl font-bold text-[#08266F]">
                    403
                </div>

                <h1 className="mb-2 text-xl font-semibold text-[#1E293B]">
                    Access denied
                </h1>

                <p className="mb-6 text-sm leading-6 text-[#64748B]">
                    You don't have permission to access this environment.
                    If you believe this is a mistake, contact your school
                    administrator or AulaForge support team.
                </p>

                <Link
                    to="/"
                    className="inline-flex rounded-lg bg-[#08266F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#061E59]"
                >
                    Return to homepage
                </Link>
            </section>
        </main>
    );
}

export default AccessDenied;

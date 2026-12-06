


import { Link } from "react-router-dom";

function AuthPageLayout({
    brand,
    title,
    description,
    children,
}) {
    return (
        <main className="min-h-screen bg-[#F5F7FB] px-4 py-10 sm:px-6">
            <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md flex-col justify-center">
                <Link
                    to="/"
                    className="mb-8 text-center text-2xl font-bold tracking-tight text-[#08266F]"
                >
                    {brand}
                </Link>

                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-7 text-center">
                        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B]">
                            {title}
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#64748B]">
                            {description}
                        </p>
                    </div>

                    {children}
                </section>

                <Link
                    to="/"
                    className="mt-6 text-center text-sm font-medium text-[#64748B] transition hover:text-[#08266F]"
                >
                    ← Back to iSchool.ng
                </Link>
            </div>
        </main>
    );
}

export default AuthPageLayout;

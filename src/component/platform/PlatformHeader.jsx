

function PlatformHeader({ onMenuClick }) {
    return (
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open platform navigation"
                    className="rounded-lg p-2 text-[#08266F] transition hover:bg-slate-100 lg:hidden"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </button>

                <div className="min-w-0">
                    <h2 className="truncate text-base font-semibold text-[#08266F] sm:text-lg">
                        Platform Overview
                    </h2>

                    <p className="hidden text-[11px] text-slate-400 sm:block">
                        AulaForge administration workspace
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <span className="hidden rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#08266F] sm:inline-flex">
                    Super Admin
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#08266F] text-sm font-semibold text-white">
                    A
                </div>
            </div>
        </header>
    );
}

export default PlatformHeader;

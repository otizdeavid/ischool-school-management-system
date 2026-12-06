
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function getInitials(name) {
    if (!name) return "A";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");
}

function Header({ onMenuClick }) {
    const { schoolId } = useParams();

    const {
        user,
        profile,
        schoolMemberships,
    } = useAuth();

    // Identify the school currently being accessed.
    const membership = schoolMemberships.find(
        (item) =>
            item.school_id === schoolId &&
            item.status === "active" &&
            item.school?.status === "active"
    );

    const school = membership?.school ?? null;

    // Resolve the signed-in user's display name.
    const displayName =
        profile?.full_name?.trim() ||
        user?.user_metadata?.full_name?.trim() ||
        user?.email?.split("@")[0] ||
        "Administrator";

    // Resolve the role assigned within this school.
    const schoolRole = membership?.roles?.find(
        (role) => role.slug === "admin"
    );

    const roleName = schoolRole?.name || "School Admin";

    const initials = getInitials(displayName);

    return (
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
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
                        School Dashboard
                    </h2>

                    <p className="truncate text-[11px] text-slate-400">
                        {school?.name || "Administration workspace"}
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <span className="hidden rounded-full bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-700 sm:inline-flex">
                    {roleName}
                </span>

                <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 sm:px-3">
                    <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#08266F] text-xs font-bold text-white"
                        aria-label={`${displayName} profile`}
                    >
                        {initials}
                    </div>

                    <div className="hidden min-w-0 sm:block">
                        <p className="max-w-36 truncate text-xs font-semibold text-slate-700">
                            {displayName}
                        </p>

                        <p className="max-w-36 truncate text-[10px] text-slate-400">
                            {school?.name || "School account"}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;

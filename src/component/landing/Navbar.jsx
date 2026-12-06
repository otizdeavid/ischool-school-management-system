


import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/klassnova-logo.webp";

const navigationLinks = [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact", href: "/#contact" },
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
            <nav
                className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="flex shrink-0 items-center"
                    aria-label="KlassNova home"
                >
                    <img
                        src={logo}
                        alt="KlassNova"
                        className="h-11 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[220px] lg:h-16 lg:max-w-[245px]"
                    />
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navigationLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[#FF8500]"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Desktop action buttons */}
                <div className="hidden items-center gap-3 lg:flex">
                    <Link
                        to="/login"
                        className="rounded-lg border border-[#08266F] px-5 py-2.5 text-sm font-semibold text-[#08266F] transition-all duration-200 hover:border-[#FF8500] hover:bg-orange-50 hover:text-[#FF8500]"
                    >
                        Login
                    </Link>

                    <Link
                        to="/get-started"
                        className="rounded-lg bg-[#FF8500] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#08266F] hover:shadow-md"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((previous) => !previous)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-[#08266F] transition-colors hover:bg-blue-50 lg:hidden"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? (
                        <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile navigation */}
            <div
                className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${menuOpen
                        ? "max-h-[450px] opacity-100"
                        : "max-h-0 border-transparent opacity-0"
                    }`}
            >
                <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
                    {navigationLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={closeMenu}
                            className="rounded-lg px-3 py-3 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-orange-50 hover:text-[#FF8500]"
                        >
                            {link.label}
                        </a>
                    ))}

                    <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-4">
                        <Link
                            to="/login"
                            onClick={closeMenu}
                            className="rounded-lg border border-[#08266F] px-5 py-3 text-center text-sm font-semibold text-[#08266F] transition-colors hover:border-[#FF8500] hover:bg-orange-50 hover:text-[#FF8500]"
                        >
                            Login
                        </Link>

                        <Link
                            to="/get-started"
                            onClick={closeMenu}
                            className="rounded-lg bg-[#FF8500] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#08266F]"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;

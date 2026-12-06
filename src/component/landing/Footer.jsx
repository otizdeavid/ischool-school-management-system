
import { Link } from "react-router-dom";
import logo from "../../assets/klassnova-logo.webp";

const exploreLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Contact", href: "/#contact" },
];

const platformLinks = [
  { label: "Register Your School", href: "/get-started" },
  { label: "Request a Demo", href: "/request-demo" },
  { label: "Login", href: "/login" },
];

function FooterLink({ href, children }) {
  const className =
    "text-sm text-[#64748B] transition-colors duration-200 hover:text-[#FF8500]";

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-blue-50/70">
      <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 lg:px-10">

        <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 lg:gap-x-8">

          {/* Brand */}
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <Link to="/" className="inline-flex">
              <img
                src={logo}
                alt="KlassNova"
                className="h-12 w-auto max-w-[190px] object-contain object-left sm:h-14 sm:max-w-[220px]"
              />
            </Link>

            <p className="mt-3 max-w-[220px] text-sm leading-6 text-[#64748B]">
              Smarter school management for brighter Nigeria.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-[#08266F]">
              Explore
            </h3>

            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[#08266F]">
              Platform
            </h3>

            <ul className="space-y-3">
              {platformLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-[#08266F]">
              Get in Touch
            </h3>

            <a
              href="/#contact"
              className="text-sm text-[#64748B] transition-colors duration-200 hover:text-[#FF8500]"
            >
              Contact Our Team
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col gap-2 border-t border-blue-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} KlassNova. All rights reserved.
          </p>

          <p className="text-xs text-[#94A3B8]">
            Powered by <span className="font-semibold text-[#08266F]">AulaForge</span>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Button from "./ui/Button";
import Logo from "./Logo";
import { contact } from "../data/siteContent";

const navLinks = [
  { to: "/", label: "Home", end: true, icon: "home" },
  { to: "/courses", label: "Programs", icon: "programs" },
  { to: "/wealth-framework", label: "Framework", icon: "framework" },
  { to: "/testimonials", label: "Stories", icon: "stories" },
  { to: "/about", label: "About", icon: "about" },
  { to: "/community", label: "Community", icon: "community" },
  { to: "/contact", label: "Contact", icon: "contact" },
];

function NavIcon({ name, className = "h-4 w-4" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "home") {
    return (
      <svg {...common}>
        <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5.2v-6.2H10.2V21H5a1 1 0 0 1-1-1v-9.5Z" />
      </svg>
    );
  }

  if (name === "programs") {
    return (
      <svg {...common}>
        <path d="M3 9.5 12 5l9 4.5L12 14 3 9.5Z" />
        <path d="M7.5 11.8V16c0 .8 2 2.4 4.5 2.4s4.5-1.6 4.5-2.4v-4.2" />
      </svg>
    );
  }

  if (name === "framework") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.4" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4" />
      </svg>
    );
  }

  if (name === "stories") {
    return (
      <svg {...common}>
        <path d="M9 7.5v9l8-4.5-8-4.5Z" />
      </svg>
    );
  }

  if (name === "community") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8.5" r="2.4" />
        <circle cx="16" cy="9.2" r="1.9" />
        <path d="M3.8 18.5c.5-2.7 2.6-4.2 5.2-4.2s4.7 1.5 5.2 4.2" />
        <path d="M14.6 14.5c1.5.2 2.8 1.1 3.4 3.2" />
      </svg>
    );
  }

  if (name === "about") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 11v5" />
        <path d="M12 8h.01" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6L19.5 7" />
    </svg>
  );
}

function BrandWordmark() {
  return (
    <span className="leading-[1.05]">
      <span className="block text-[0.84rem] font-extrabold tracking-tight text-[#121826] sm:text-[1.02rem]">
        10X Wealth
      </span>
      <span className="block text-[0.84rem] font-extrabold tracking-tight text-[#e8a317] sm:text-[1.02rem]">
        Creators
      </span>
    </span>
  );
}

function desktopLinkClass({ isActive }) {
  return [
    "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.8125rem] font-semibold whitespace-nowrap transition-all duration-200",
    isActive
      ? "bg-[#10192e] text-white shadow-[0_8px_18px_rgba(16,25,46,0.22)]"
      : "text-[#1c2433] hover:bg-[#f6f3ea]",
  ].join(" ");
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", menuOpen);
    return () => document.documentElement.classList.remove("nav-open");
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`px-3 transition-all duration-300 sm:px-5 ${
          scrolled ? "pt-2 sm:pt-3" : "pt-3 sm:pt-4"
        }`}
      >
        <nav
          className={`site-nav mx-auto flex max-w-7xl items-center justify-between gap-3 border border-[#efe8d6] bg-white shadow-[0_10px_30px_rgba(16,25,46,0.08)] transition-all duration-300 ${
            scrolled
              ? "min-h-14 rounded-2xl px-3 py-1.5 sm:px-4 lg:rounded-full"
              : "min-h-[4.25rem] rounded-2xl px-3 py-2 sm:min-h-[4.5rem] sm:px-4 lg:rounded-full lg:px-5"
          }`}
          aria-label="Main navigation"
        >
          <div className="flex min-w-0 flex-1 items-center">
            <Link
              to="/"
              className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
              onClick={() => setMenuOpen(false)}
            >
              <Logo size="md" alt="" />
              <BrandWordmark />
            </Link>

            <span className="mx-3 hidden h-9 w-px shrink-0 bg-[#e7e2d6] xl:mx-4 xl:block" aria-hidden="true" />

            <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto xl:flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} end={link.end} className={desktopLinkClass}>
                  <NavIcon name={link.icon} />
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              href={contact.whatsappGroup}
              variant="gold"
              size="sm"
              className="hidden whitespace-nowrap lg:inline-flex"
            >
              <NavIcon name="community" className="h-4 w-4" />
              Join Community
            </Button>

            <button
              type="button"
              className={`nav-burger inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:hidden ${
                menuOpen
                  ? "border-primary/30 bg-primary text-primary-fg shadow-[var(--shadow-glow)]"
                  : "border-border/80 bg-surface/90 text-text hover:bg-surface-elevated"
              }`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "opacity-0 translate-x-2" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <div
        className={`xl:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={`fixed inset-0 z-40 bg-[#0b1220]/50 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Close menu overlay"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />

        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`mobile-drawer fixed inset-x-3 z-50 overflow-hidden rounded-3xl border border-border/70 bg-white shadow-[0_28px_70px_rgba(11,18,32,0.22)] transition-all duration-300 ease-out sm:inset-x-5 ${
            menuOpen
              ? "top-[4.75rem] translate-y-0 opacity-100 sm:top-[5.25rem]"
              : "top-[4.75rem] -translate-y-3 opacity-0 sm:top-[5.25rem]"
          }`}
        >
          <div className="max-h-[min(34rem,calc(100dvh-6.5rem))] overflow-y-auto overscroll-contain p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#f8f1de] to-white px-4 py-3 ring-1 ring-primary/15">
              <div className="flex min-w-0 items-center gap-3">
                <Logo size="sm" alt="" />
                <BrandWordmark />
              </div>
            </div>

            <nav className="flex flex-col gap-1.5" aria-label="Mobile links">
              {navLinks.map((link, index) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  style={{ transitionDelay: menuOpen ? `${80 + index * 35}ms` : "0ms" }}
                  className={({ isActive }) =>
                    [
                      "mobile-nav-link flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-all duration-300",
                      menuOpen ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0",
                      isActive
                        ? "bg-[#10192e] text-white shadow-[0_8px_18px_rgba(16,25,46,0.22)]"
                        : "bg-surface-elevated/60 text-text hover:bg-accent-soft hover:text-primary",
                    ].join(" ")
                  }
                >
                  <span className="flex items-center gap-3">
                    <NavIcon name={link.icon} className="h-5 w-5" />
                    <span>{link.label}</span>
                  </span>
                  <svg className="h-4 w-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-4">
              <Button
                href={contact.whatsappGroup}
                variant="gold"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                <NavIcon name="community" className="h-4 w-4" />
                Join Community
              </Button>
              <Button
                to="/contact"
                variant="secondary"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Book a Discovery Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

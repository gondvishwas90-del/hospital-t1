"use client";

import { useEffect, useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (presetSpecialty?: string) => void;
}

const NAV_LINKS = [
  { label: "Find a Doctor", href: "#find-doctor" },
  { label: "Specialties", href: "#specialties" },
  { label: "Locations", href: "#locations" },
  { label: "Patients & Visitors", href: "#patients-visitors" },
  { label: "Health Library", href: "#health-library" },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top Urgent Care & Transparency Ribbon */}
      <div
        id="ribbon"
        className="relative z-40 w-full py-2 px-4 text-center text-xs sm:text-[13px] font-normal tracking-tight text-[#231A1F]"
        style={{ background: "var(--grad)" }}
      >
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-2 w-2 rounded-full bg-[#1f8f6e] animate-live-dot" />
            24/7 Emergency Triage: ~12 min
          </span>
          <span className="opacity-50">·</span>
          <a
            href="tel:18005550199"
            className="inline-flex items-center gap-1 underline decoration-black/25 underline-offset-2 hover:decoration-black"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Emergency: 1-800-555-0199
          </a>
          <span className="hidden sm:inline opacity-50">·</span>
          <span className="hidden sm:inline opacity-85">
            Same-day Telehealth &amp; Digital Lab Results
          </span>
        </span>
      </div>

      {/* Sticky Glass Navigation */}
      <header
        id="nav"
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          solid
            ? "backdrop-blur-xl border-b border-[var(--line)] shadow-[0_6px_30px_-14px_rgba(35,26,31,0.14)]"
            : "bg-transparent"
        }`}
        style={solid ? { backgroundColor: "var(--nav-solid)" } : undefined}
      >
        <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-5">
          {/* Hospital Brand Mark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold text-[#231A1F] shadow-sm transition-transform duration-300 group-hover:scale-105"
              style={{ background: "var(--grad)" }}
              aria-hidden="true"
            >
              A+
            </span>
            <span className="font-disp text-[17px] font-medium tracking-tight text-[var(--ink)]">
              Aurelia{" "}
              <span className="font-normal opacity-65">Medical</span>
            </span>
          </a>

          {/* Desktop Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 text-[14px] font-normal text-[var(--ink-muted)]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[var(--ink)] py-1"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="transition-colors hover:text-[var(--ink)] py-1 cursor-pointer"
            >
              Appointments
            </button>
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-grad hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-[13.5px] cursor-pointer"
            >
              Book Appointment
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full glass-card text-[var(--ink)] cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            className="lg:hidden border-t border-[var(--line)] px-5 py-5 backdrop-blur-2xl"
            style={{ backgroundColor: "var(--nav-solid)" }}
          >
            <nav className="flex flex-col gap-3 text-[15px]">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1.5 text-[var(--ink)] border-b border-[var(--line)]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn-grad mt-2 w-full rounded-full py-3 text-center text-[14px] cursor-pointer"
              >
                Book Appointment
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

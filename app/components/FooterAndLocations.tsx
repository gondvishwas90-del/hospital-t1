"use client";

import { useState } from "react";
import { Clock, MapPin, Phone, ShieldAlert, X } from "lucide-react";
import { CAMPUSES } from "@/app/data/hospital-data";

interface FooterAndLocationsProps {
  onOpenBooking: (presetSpecialty?: string) => void;
}

export function FooterAndLocations({
  onOpenBooking,
}: FooterAndLocationsProps) {
  const [policyModal, setPolicyModal] = useState<
    "privacy" | "nondiscrimination" | null
  >(null);

  return (
    <>
      {/* Locations & Visiting Hours Band (#locations) */}
      <section id="locations" className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow rv">CAMPUSES &amp; VISITING HOURS</p>
              <h2 className="font-disp rv d1 mt-2 text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.08] text-[var(--ink)]">
                Three campuses,{" "}
                <em className="font-serif-em">one connected record.</em>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-grad rv d2 self-start md:self-auto rounded-full px-6 py-3 text-[14px] cursor-pointer"
            >
              Schedule Campus Visit
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CAMPUSES.map((campus, idx) => (
              <div
                key={campus.name}
                className={`rv d${idx + 1} glass-card rounded-[28px] p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--surface-solid)] border border-[var(--line)]">
                      <MapPin className="w-4 h-4 text-[var(--accent)]" />
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {campus.erStatus}
                    </span>
                  </div>

                  <h3 className="font-disp mt-4 text-[20px] font-normal text-[var(--ink)]">
                    {campus.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[var(--ink-muted)]">
                    {campus.address}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-[var(--line)] pt-4 text-[13.5px] text-[var(--ink-muted)]">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <a
                      href={`tel:${campus.phone.replace(/[^\d]/g, "")}`}
                      className="hover:text-[var(--ink)]"
                    >
                      {campus.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    <span>{campus.hours}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Grounded Hospital Footer */}
      <footer className="relative z-10 bg-[#181118] text-[#F6EEF2] pt-16 pb-24 sm:pb-14">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            {/* Brand + Main Numbers */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold text-[#231A1F]"
                  style={{ background: "var(--grad)" }}
                >
                  A+
                </span>
                <span className="font-disp text-lg font-medium text-white">
                  Aurelia Medical Center
                </span>
              </div>
              <p className="text-[14px] text-white/70 leading-relaxed max-w-[320px]">
                Academic-grade clinical excellence, 24/7 emergency readiness,
                and transparent digital records designed around patients and
                families.
              </p>

              <div className="space-y-1.5 pt-2 text-[14px]">
                <p>
                  <span className="text-white/55">24/7 Emergency Line:</span>{" "}
                  <a
                    href="tel:18005550199"
                    className="font-medium text-[#F6C9A8] hover:underline"
                  >
                    1-800-555-0199
                  </a>
                </p>
                <p>
                  <span className="text-white/55">Main Appointments:</span>{" "}
                  <a
                    href="tel:5552348800"
                    className="text-white hover:underline"
                  >
                    (555) 234-8800
                  </a>
                </p>
                <p>
                  <span className="text-white/55">Lab &amp; Records Desk:</span>{" "}
                  <a
                    href="tel:5552348820"
                    className="text-white hover:underline"
                  >
                    (555) 234-8820
                  </a>
                </p>
              </div>
            </div>

            {/* Campus Addresses */}
            <div className="md:col-span-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#E7A1B6]">
                Campus Addresses
              </p>
              <ul className="mt-4 space-y-3 text-[13.5px] text-white/75">
                {CAMPUSES.map((c) => (
                  <li key={c.name}>
                    <strong className="block font-medium text-white">
                      {c.name}
                    </strong>
                    <span>{c.address}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visiting Hours + Socials */}
            <div className="md:col-span-4 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#E7A1B6]">
                  Visiting Hours
                </p>
                <ul className="mt-4 space-y-2 text-[13.5px] text-white/75">
                  <li>
                    <strong className="text-white font-medium">
                      Emergency &amp; ICU:
                    </strong>{" "}
                    Open 24 hours daily (family pass at desk)
                  </li>
                  <li>
                    <strong className="text-white font-medium">
                      Inpatient Suites:
                    </strong>{" "}
                    8:00 am – 9:00 pm daily
                  </li>
                  <li>
                    <strong className="text-white font-medium">
                      Outpatient &amp; Labs:
                    </strong>{" "}
                    Mon–Sat · 7:00 am – 8:00 pm
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/50 mb-2.5">
                  Connect
                </p>
                <div className="flex flex-wrap gap-2.5 text-xs">
                  {["Instagram", "LinkedIn", "YouTube", "X / Health Alerts"].map(
                    (social) => (
                      <a
                        key={social}
                        href="#health-library"
                        className="rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-white/40 hover:text-white transition-colors"
                      >
                        {social}
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Row: Privacy Policy + Non-Discrimination Notice */}
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-white/60">
            <p>© 2026 Aurelia Medical Center · All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPolicyModal("privacy")}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy &amp; HIPAA Notice
              </button>
              <button
                type="button"
                onClick={() => setPolicyModal("nondiscrimination")}
                className="hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Non-Discrimination Notice
              </button>
              <a href="#top" className="hover:text-white">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy / Non-Discrimination Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="w-full max-w-[540px] rounded-[28px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-5 h-5 text-[var(--accent)]" />
                <h3 className="font-disp text-xl text-[var(--ink)]">
                  {policyModal === "privacy"
                    ? "Privacy Policy & HIPAA Notice"
                    : "Notice of Non-Discrimination"}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close notice"
                onClick={() => setPolicyModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 text-sm text-[var(--ink-muted)] leading-relaxed">
              {policyModal === "privacy"
                ? "Aurelia Medical Center protects your electronic health records in strict compliance with HIPAA privacy and security rules. Medical records, lab panels, and imaging are encrypted end-to-end and never shared for marketing."
                : "Aurelia Medical Center complies with applicable federal civil rights laws and does not discriminate on the basis of race, color, national origin, age, disability, sex, gender identity, or ability to pay for emergency stabilization."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

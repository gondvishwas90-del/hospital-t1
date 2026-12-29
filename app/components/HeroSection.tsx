"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  Search,
  Sparkles,
  Stethoscope,
  UserRoundSearch,
} from "lucide-react";
import {
  CAMPUSES,
  DOCTORS,
  MARQUEE_CHIPS,
  SPECIALTIES,
} from "@/app/data/hospital-data";

interface HeroSectionProps {
  onOpenBooking: (presetSpecialty?: string, presetDoctor?: string) => void;
  onOpenTour: () => void;
}

export function HeroSection({ onOpenBooking, onOpenTour }: HeroSectionProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const doctors = DOCTORS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.campus.toLowerCase().includes(q)
    ).slice(0, 3);

    const specialties = SPECIALTIES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.procedures.some((p) => p.toLowerCase().includes(q))
    ).slice(0, 3);

    const campuses = CAMPUSES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q)
    ).slice(0, 2);

    return { doctors, specialties, campuses };
  }, [query]);

  const hasMatches =
    searchResults &&
    (searchResults.doctors.length > 0 ||
      searchResults.specialties.length > 0 ||
      searchResults.campuses.length > 0);

  return (
    <section id="top" className="relative z-10 pt-10 pb-8 sm:pt-14 sm:pb-12">
      <div className="mx-auto max-w-[1180px] px-5">
        {/* Centered Editorial Headline + Global Search */}
        <div className="mx-auto max-w-[820px] text-center">
          <p className="eyebrow rv in">
            AURELIA MEDICAL CENTER · 24/7 CARE ACROSS 3 CAMPUSES
          </p>

          <h1 className="font-disp rv in d1 mt-4 text-[clamp(40px,6vw,68px)] font-normal leading-[1.04] text-[var(--ink)]">
            Healthcare designed around{" "}
            <em className="font-serif-em">your whole life.</em>
          </h1>

          <p className="rv in d2 mx-auto mt-5 max-w-[600px] text-[17px] sm:text-[18.5px] font-light text-[var(--ink-muted)] leading-relaxed">
            Find board-certified specialists, book same-day virtual or in-person
            visits, and track your labs and recovery in one calm hospital
            experience.
          </p>

          {/* Global Hospital Search Bar */}
          <div className="rv in d3 relative mx-auto mt-8 max-w-[680px]">
            <div className="glass-card flex items-center gap-2 rounded-full p-2 pl-5 shadow-[0_18px_45px_-20px_rgba(35,26,31,0.22)] focus-within:border-[var(--accent)] transition-colors">
              <Search className="w-5 h-5 shrink-0 text-[var(--accent)]" />
              <input
                id="global-hospital-search"
                name="q"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                placeholder="Search doctors, specialties, symptoms, or locations..."
                aria-label="Global hospital search for doctors, conditions, and locations"
                className="w-full bg-transparent text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none py-2"
              />
              <button
                type="button"
                onClick={() => {
                  if (searchResults?.doctors[0]) {
                    onOpenBooking(
                      searchResults.doctors[0].specialty,
                      searchResults.doctors[0].name
                    );
                  } else if (searchResults?.specialties[0]) {
                    onOpenBooking(searchResults.specialties[0].name);
                  } else {
                    const el = document.getElementById("find-doctor");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-grad shrink-0 rounded-full px-5 py-2.5 text-[13.5px] cursor-pointer"
              >
                Search Care
              </button>
            </div>

            {/* Quick Suggestion Chips below search */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="opacity-65">Popular:</span>
              {["Cardiology", "Pediatrics", "Dr. Rostova", "MRI", "Westside"].map(
                (chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setQuery(chip);
                      setFocused(true);
                    }}
                    className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    {chip}
                  </button>
                )
              )}
            </div>

            {/* Autocomplete Dropdown */}
            {focused && query.trim().length > 0 && (
              <div
                className="absolute left-0 right-0 top-[62px] z-30 rounded-3xl border border-[var(--line-strong)] p-4 text-left shadow-2xl backdrop-blur-2xl"
                style={{ backgroundColor: "var(--surface-solid)" }}
              >
                {hasMatches ? (
                  <div className="space-y-4">
                    {searchResults.doctors.length > 0 && (
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-faint)] mb-2">
                          Doctors
                        </p>
                        <div className="space-y-1.5">
                          {searchResults.doctors.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onMouseDown={() =>
                                onOpenBooking(doc.specialty, doc.name)
                              }
                              className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left hover:bg-black/[0.04] transition-colors cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5">
                                <Stethoscope className="w-4 h-4 text-[var(--accent)]" />
                                <span>
                                  <strong className="block text-[14px] font-medium text-[var(--ink)]">
                                    {doc.name}
                                  </strong>
                                  <span className="text-xs text-[var(--ink-muted)]">
                                    {doc.specialty} · {doc.campus}
                                  </span>
                                </span>
                              </span>
                              <span className="text-xs font-medium text-[var(--mint)]">
                                {doc.nextAvailable}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.specialties.length > 0 && (
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-faint)] mb-2">
                          Specialties &amp; Services
                        </p>
                        <div className="space-y-1.5">
                          {searchResults.specialties.map((spec) => (
                            <button
                              key={spec.id}
                              type="button"
                              onMouseDown={() => onOpenBooking(spec.name)}
                              className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left hover:bg-black/[0.04] transition-colors cursor-pointer"
                            >
                              <span>
                                <strong className="block text-[14px] font-medium text-[var(--ink)]">
                                  {spec.name}
                                </strong>
                                <span className="text-xs text-[var(--ink-muted)]">
                                  {spec.tagline}
                                </span>
                              </span>
                              <ArrowRight className="w-4 h-4 text-[var(--ink-faint)]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.campuses.length > 0 && (
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-faint)] mb-2">
                          Locations
                        </p>
                        <div className="space-y-1.5">
                          {searchResults.campuses.map((campus) => (
                            <a
                              key={campus.name}
                              href="#locations"
                              className="flex items-center justify-between rounded-2xl px-3 py-2 hover:bg-black/[0.04] transition-colors"
                            >
                              <span className="flex items-center gap-2.5">
                                <MapPin className="w-4 h-4 text-[var(--accent)]" />
                                <span>
                                  <strong className="block text-[14px] font-medium text-[var(--ink)]">
                                    {campus.name}
                                  </strong>
                                  <span className="text-xs text-[var(--ink-muted)]">
                                    {campus.address}
                                  </span>
                                </span>
                              </span>
                              <span className="text-xs text-[var(--accent)]">
                                {campus.erStatus}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-[var(--ink-muted)] py-2">
                    No direct match for &ldquo;{query}&rdquo;. Try{" "}
                    <button
                      type="button"
                      onMouseDown={() => onOpenBooking()}
                      className="underline text-[var(--accent)] cursor-pointer"
                    >
                      booking a general triage consult
                    </button>
                    .
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="rv in d4 mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="btn-grad inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Appointment
            </button>
            <a
              href="#find-doctor"
              className="glass-card inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-normal text-[var(--ink)] transition-transform hover:-translate-y-0.5"
            >
              <UserRoundSearch className="w-4 h-4 text-[var(--accent)]" />
              Find a Doctor
            </a>
          </div>

          <p className="mt-3.5 text-[13px] text-[var(--ink-faint)]">
            120+ board-certified specialists · Most major insurance accepted ·
            24/7 Emergency care
          </p>
        </div>

        {/* Hero Visual Frame + Floating 3D Glass Care Emblem */}
        <div className="rv in d4 relative mx-auto mt-10 max-w-[1000px]">
          <div className="relative overflow-hidden rounded-[32px] border border-[var(--line-strong)] bg-[var(--plum)] shadow-[0_32px_70px_-28px_rgba(35,26,31,0.35)] aspect-[16/9]">
            <Image
              src="/images/hero-hospital.jpg"
              alt="Aurelia Medical Center cardiologist consulting warmly with a patient in our sunlit atrium suite"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1000px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(25,16,22,0.06) 0%, rgba(25,16,22,0.48) 100%)",
              }}
            />

            {/* Top-left live hospital status pill */}
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 rounded-full bg-white/92 px-4 py-2 text-xs sm:text-[13px] text-[#231A1F] flex items-center gap-2 shadow-lg backdrop-blur-md border border-white/60">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2c9e7e] animate-live-dot" />
              <span className="font-medium">Midtown ER Active</span>
              <span className="opacity-45">·</span>
              <span className="font-dots text-[12px] font-bold">12 min wait</span>
            </div>

            {/* Center Pulsing Tour CTA */}
            <button
              type="button"
              onClick={onOpenTour}
              className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
            >
              <span
                className="animate-vpulse flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full text-[#231A1F] shadow-xl transition-transform duration-300 group-hover:scale-105"
                style={{ background: "var(--grad)" }}
              >
                <Sparkles className="w-7 h-7" />
              </span>
              <span className="rounded-full bg-[#231A1F]/78 px-4 py-1.5 text-xs sm:text-[13px] font-normal text-white backdrop-blur-md">
                Inside Aurelia · Patient Journey Preview
              </span>
            </button>

            {/* Bottom Care Coordination Bar (kept clear of bottom-right floating emblem) */}
            <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 max-w-[440px]">
              <div className="rounded-2xl bg-[#1E1320]/80 px-4 py-2.5 text-white backdrop-blur-md border border-white/15">
                <p className="text-[11px] uppercase tracking-widest text-white/75">
                  Unified Care Record
                </p>
                <p className="text-sm font-normal">
                  Your doctor, imaging &amp; lab results connected in one room
                </p>
              </div>
            </div>
          </div>

          {/* Floating 3D Glassmorphic Care Emblem (matches yanny.space floating mascot placement) */}
          <div className="animate-levitate hidden md:flex flex-col items-end absolute -right-6 -bottom-6 z-20 pointer-events-none">
            <div className="mb-2 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-[var(--ink)] shadow-lg">
              &ldquo;Let&rsquo;s plan your care together.&rdquo;
            </div>
            <div className="relative h-28 w-28 overflow-hidden rounded-[28px] border border-white/60 shadow-2xl">
              <Image
                src="/images/care-emblem.jpg"
                alt="Aurelia 3D glass medical care emblem"
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Care Services Marquee */}
      <div className="mt-12 overflow-hidden border-y border-[var(--line)] py-3.5 bg-[var(--glass)] backdrop-blur-md">
        <div className="animate-marquee flex items-center gap-4">
          {[...MARQUEE_CHIPS, ...MARQUEE_CHIPS].map((chip, idx) => (
            <button
              key={`${chip}-${idx}`}
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-4 py-1.5 text-[13px] text-[var(--ink)] shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--grad)" }}
              />
              {chip}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

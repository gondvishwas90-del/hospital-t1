"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  Star,
  Stethoscope,
} from "lucide-react";
import { DOCTORS, SPECIALTIES } from "@/app/data/hospital-data";

interface SpecialtiesSectionProps {
  onOpenBooking: (presetSpecialty?: string, presetDoctor?: string) => void;
}

export function SpecialtiesSection({ onOpenBooking }: SpecialtiesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [doctorFilter, setDoctorFilter] = useState("All");

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(SPECIALTIES.length - 1, index));
    setActiveIdx(clamped);
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 4, behavior: "smooth" });
    }
  };

  const filteredDoctors =
    doctorFilter === "All"
      ? DOCTORS
      : DOCTORS.filter((d) =>
          d.specialty.toLowerCase().includes(doctorFilter.toLowerCase())
        );

  return (
    <section
      id="specialties"
      className="relative z-10 py-20 sm:py-28 border-y border-[var(--line)]"
      style={{ background: "var(--band-sky)" }}
    >
      <div className="mx-auto max-w-[1180px] px-5">
        {/* Header + Carousel Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow rv">CENTERS OF EXCELLENCE</p>
            <h2 className="font-disp rv d1 mt-2 text-[clamp(32px,4.5vw,50px)] font-normal leading-[1.08] text-[var(--ink)]">
              Specialized teams,{" "}
              <em className="font-serif-em">working as one.</em>
            </h2>
          </div>

          <div className="rv d2 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous specialty"
              onClick={() => scrollToCard(activeIdx - 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full glass-card text-[var(--ink)] transition-transform hover:scale-105 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next specialty"
              onClick={() => scrollToCard(activeIdx + 1)}
              className="flex h-11 w-11 items-center justify-center rounded-full glass-card text-[var(--ink)] transition-transform hover:scale-105 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel of Specialties */}
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const approx = Math.round(el.scrollLeft / 360);
            if (approx !== activeIdx && approx < SPECIALTIES.length) {
              setActiveIdx(approx);
            }
          }}
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory"
        >
          {SPECIALTIES.map((spec) => (
            <article
              key={spec.id}
              className="snap-start shrink-0 w-[86vw] sm:w-[370px] rounded-[30px] border border-[var(--line)] bg-[var(--surface-solid)] p-7 flex flex-col justify-between shadow-[0_18px_40px_-24px_rgba(35,26,31,0.18)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-dots text-sm font-bold text-[var(--accent)]">
                    {spec.code}
                  </span>
                  <span className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-[10.5px] font-medium uppercase tracking-widest text-[var(--ink-muted)]">
                    {spec.badge}
                  </span>
                </div>

                <div
                  className={`mt-5 rounded-2xl bg-gradient-to-br ${spec.accentBg} p-4 border border-white/60`}
                >
                  <h3 className="font-disp text-[22px] font-normal text-[var(--ink)]">
                    {spec.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[var(--ink-muted)]">
                    {spec.tagline}
                  </p>
                </div>

                <p className="mt-4 text-[14.5px] text-[var(--ink-muted)] leading-relaxed">
                  {spec.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {spec.procedures.map((proc) => (
                    <li
                      key={proc}
                      className="flex items-center gap-2 text-[13.5px] text-[var(--ink)]"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--mint)]" />
                      {proc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--line)] pt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[12px] text-[var(--ink-faint)]">
                    Lead: {spec.leadDoctor}
                  </p>
                  <p className="text-[12.5px] font-medium text-[var(--accent)]">
                    {spec.waitTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(spec.name, spec.leadDoctor)}
                  className="btn-grad inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] cursor-pointer"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  Book
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {SPECIALTIES.map((spec, idx) => (
            <button
              key={spec.id}
              type="button"
              aria-label={`View ${spec.name}`}
              onClick={() => scrollToCard(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? "w-7 bg-[var(--accent)]"
                  : "w-2 bg-[var(--line-strong)]"
              }`}
            />
          ))}
        </div>

        {/* Find a Doctor Directory Strip (#find-doctor) */}
        <div
          id="find-doctor"
          className="rv mt-16 rounded-[32px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 backdrop-blur-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="eyebrow">FIND A DOCTOR</p>
              <h3 className="font-disp mt-1 text-[26px] sm:text-[32px] font-normal text-[var(--ink)]">
                Meet our{" "}
                <em className="font-serif-em">board-certified physicians.</em>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                "All",
                "Cardiology",
                "Oncology",
                "Orthopedics",
                "Neurology",
                "Pediatrics",
                "Primary Care",
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDoctorFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-[13px] transition-all cursor-pointer ${
                    doctorFilter === cat
                      ? "bg-[var(--plum)] text-white"
                      : "bg-[var(--surface-solid)] border border-[var(--line)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1 text-[11.5px] font-medium text-[var(--accent)]">
                      <Stethoscope className="w-3.5 h-3.5" />
                      {doc.specialty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)]">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {doc.rating}
                    </span>
                  </div>
                  <h4 className="font-disp mt-3 text-[18px] font-medium text-[var(--ink)]">
                    {doc.name}
                  </h4>
                  <p className="text-[13px] text-[var(--ink-muted)]">
                    {doc.title}
                  </p>
                  <p className="mt-2 text-xs text-[var(--ink-faint)]">
                    {doc.campus} · {doc.languages}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                  <span className="text-xs font-medium text-[var(--mint)]">
                    Next: {doc.nextAvailable}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(doc.specialty, doc.name)}
                    className="rounded-full border border-[var(--line-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--plum)] hover:text-white transition-colors cursor-pointer"
                  >
                    Book Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CalendarClock,
  FlaskConical,
  HeartPulse,
  Siren,
  Video,
} from "lucide-react";

interface QuickCareSectionProps {
  onOpenBooking: (presetSpecialty?: string, presetDoctor?: string, mode?: "In-Person" | "Telehealth") => void;
  onOpenLabs: () => void;
}

const CHAT_STEPS = [
  {
    sender: "patient",
    text: "I need a Cardiology checkup this Tuesday or Thursday morning.",
  },
  {
    sender: "ai",
    text: "Checking Dr. Elena Rostova's schedule at Main Medical Campus...",
  },
  {
    sender: "done",
    text: "Confirmed: Cardiac Consult · Tue 9:30 am & Lab Panel at 8:45 am",
  },
];

export function QuickCareSection({
  onOpenBooking,
  onOpenLabs,
}: QuickCareSectionProps) {
  const [chatStep, setChatStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const reducedTimer = window.setTimeout(() => setChatStep(2), 0);
      return () => window.clearTimeout(reducedTimer);
    }

    const timer = window.setInterval(() => {
      setChatStep((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  const cards = [
    {
      id: "emergency",
      icon: Siren,
      eyebrow: "24/7 LEVEL-1 TRAUMA",
      title: "Emergency & Urgent Care",
      desc: "Walk-in critical triage with cardiac, stroke, and pediatric specialists on site every hour.",
      metric: "12 min",
      metricLabel: "Median ER Triage",
      cta: "View ER & Campuses",
      accent: "from-[#f6c9a8]/35 to-[#e7a1b6]/35",
      action: () => {
        document
          .getElementById("locations")
          ?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "telehealth",
      icon: Video,
      eyebrow: "VIRTUAL CLINIC",
      title: "Telehealth / Virtual Visits",
      desc: "Video consultations with Aurelia physicians for acute symptoms, prescriptions, and follow-ups.",
      metric: "15 min",
      metricLabel: "Next Video Slot",
      cta: "Start Virtual Visit",
      accent: "from-[#a7d8ff]/35 to-[#bea8f0]/30",
      action: () => onOpenBooking("Primary Care", undefined, "Telehealth"),
    },
    {
      id: "primary-care",
      icon: HeartPulse,
      eyebrow: "LONG-TERM WELLNESS",
      title: "Primary Care",
      desc: "Annual physicals, metabolic screening, vaccinations, and seamless specialist referrals.",
      metric: "Today",
      metricLabel: "Same-Day Openings",
      cta: "Book Primary Care",
      accent: "from-[#e7a1b6]/30 to-[#bea8f0]/30",
      action: () => onOpenBooking("Primary Care", "Dr. Mateo Silva, MD", "In-Person"),
    },
    {
      id: "lab-results",
      icon: FlaskConical,
      eyebrow: "PATIENT PORTAL",
      title: "Lab Results & Imaging",
      desc: "View verified blood panels, radiology scans, and plain-language doctor notes as soon as they finalize.",
      metric: "2 hrs",
      metricLabel: "Avg. Turnaround",
      cta: "Preview Lab Portal",
      accent: "from-[#bea8f0]/30 to-[#f6c9a8]/35",
      action: onOpenLabs,
    },
  ];

  return (
    <section className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow rv">QUICK-ACCESS CARE</p>
            <h2 className="font-disp rv d1 mt-2 text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.08] text-[var(--ink)]">
              Right care,{" "}
              <em className="font-serif-em">right when you need it.</em>
            </h2>
          </div>
          <p className="rv d2 max-w-[400px] text-[15.5px] text-[var(--ink-muted)]">
            Skip phone trees and guesswork. Jump directly to emergency triage,
            virtual care, primary physicians, or your diagnostic portal.
          </p>
        </div>

        {/* 4 Quick-Access Glass Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={card.action}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    card.action();
                  }
                }}
                className={`rv d${index + 1} group glass-card relative flex flex-col justify-between rounded-[28px] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-22px_rgba(35,26,31,0.25)] cursor-pointer`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-[var(--ink)] border border-white/50`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-right">
                      <span className="font-dots block text-lg font-bold text-[var(--accent)]">
                        {card.metric}
                      </span>
                      <span className="block text-[11px] text-[var(--ink-faint)]">
                        {card.metricLabel}
                      </span>
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-faint)]">
                    {card.eyebrow}
                  </p>
                  <h3 className="font-disp mt-1.5 text-[21px] font-normal text-[var(--ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] text-[var(--ink-muted)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 text-[13.5px] font-medium text-[var(--ink)]">
                  <span>{card.cta}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-solid)] border border-[var(--line)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Triage -> Live Calendar Flow (Signature animation inspired by yanny.space/planner) */}
        <div className="rv d2 mt-10 glass-card rounded-[32px] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow">SMART CARE COORDINATION</p>
              <h3 className="font-disp mt-2 text-[28px] sm:text-[34px] leading-[1.12] font-normal text-[var(--ink)]">
                Ask once.{" "}
                <em className="font-serif-em">Your week lines up.</em>
              </h3>
              <p className="mt-3 text-[15px] text-[var(--ink-muted)]">
                Tell our care coordinator what you need—consults, fasting labs,
                and follow-ups automatically slot around your schedule without
                repeat intake forms.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-1.5">
                  <Activity className="w-3.5 h-3.5 text-[var(--mint)]" />
                  Labs synced before visit
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Zero duplicate paperwork
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[26px] border border-[var(--line)] bg-[var(--surface-solid)] p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: "var(--grad)" }}
                    />
                    <span className="text-[13px] font-medium text-[var(--ink)]">
                      Aurelia Care Coordinator
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      Live Triage
                    </span>
                  </div>
                  <span className="font-dots text-xs text-[var(--ink-faint)]">
                    SYNCED
                  </span>
                </div>

                {/* Animated Chat Messages */}
                <div className="mt-4 space-y-2.5 min-h-[126px]">
                  <div className="flex justify-end">
                    <div className="rounded-2xl rounded-br-sm bg-[var(--plum)] px-4 py-2.5 text-[13.5px] text-white max-w-[85%]">
                      {CHAT_STEPS[0].text}
                    </div>
                  </div>

                  {chatStep === 0 && (
                    <div className="flex items-center gap-1.5 rounded-2xl bg-black/[0.04] px-4 py-3 w-fit">
                      <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span className="typing-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
                    </div>
                  )}

                  {chatStep >= 1 && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl rounded-bl-sm border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-[13.5px] text-[var(--ink)] max-w-[88%]">
                        {CHAT_STEPS[1].text}
                      </div>
                    </div>
                  )}

                  {chatStep >= 2 && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-2.5 text-[13px] text-[var(--ink)]">
                      <span>✓ {CHAT_STEPS[2].text}</span>
                      <button
                        type="button"
                        onClick={() => onOpenBooking("Cardiology")}
                        className="shrink-0 font-medium text-[var(--accent)] underline cursor-pointer"
                      >
                        Book
                      </button>
                    </div>
                  )}
                </div>

                {/* Live Mon-Sun Mini Calendar Pop-In */}
                <div className="mt-4 grid grid-cols-7 gap-1.5 border-t border-[var(--line)] pt-3 text-center text-[11px]">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                    (day) => {
                      const active =
                        chatStep >= 2 && (day === "Tue" || day === "Thu");
                      return (
                        <div
                          key={day}
                          className={`rounded-xl py-2 px-1 transition-all duration-500 ${
                            active
                              ? "bg-[var(--plum)] text-white shadow-sm scale-[1.03]"
                              : "bg-black/[0.03] text-[var(--ink-faint)]"
                          }`}
                        >
                          <span className="block font-medium">{day}</span>
                          <span className="mt-0.5 block text-[10px] opacity-85">
                            {active ? (day === "Tue" ? "9:30a" : "Lab") : "—"}
                          </span>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Play, Quote, X } from "lucide-react";
import { PATIENT_STORIES, PatientStory } from "@/app/data/hospital-data";

interface PatientStoriesSectionProps {
  onOpenBooking: (presetSpecialty?: string) => void;
}

export function PatientStoriesSection({
  onOpenBooking,
}: PatientStoriesSectionProps) {
  const [selectedId, setSelectedId] = useState(PATIENT_STORIES[0].id);
  const [videoStory, setVideoStory] = useState<PatientStory | null>(null);

  const activeStory =
    PATIENT_STORIES.find((s) => s.id === selectedId) ?? PATIENT_STORIES[0];

  return (
    <section
      id="patients-visitors"
      className="relative z-10 py-20 sm:py-28 border-b border-[var(--line)]"
      style={{ background: "var(--band-peach)" }}
    >
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow rv">PATIENTS &amp; RECOVERY STORIES</p>
            <h2 className="font-disp rv d1 mt-2 text-[clamp(32px,4.4vw,50px)] font-normal leading-[1.08] text-[var(--ink)]">
              Real recoveries,{" "}
              <em className="font-serif-em">in their own words.</em>
            </h2>
          </div>

          {/* Story Selector Pills */}
          <div className="rv d2 flex flex-wrap gap-2">
            {PATIENT_STORIES.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setSelectedId(story.id)}
                className={`rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer ${
                  story.id === activeStory.id
                    ? "bg-[var(--plum)] text-white shadow-sm"
                    : "glass-card text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {story.patientName}
              </button>
            ))}
          </div>
        </div>

        {/* Main Split Story Card */}
        <div className="rv d2 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[34px] border border-[var(--line)] bg-[var(--surface-solid)] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-30px_rgba(35,26,31,0.2)]">
          {/* Left Visual / Video Highlight */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] aspect-[4/3] bg-[var(--plum)]">
              <Image
                src={activeStory.image ?? "/images/story-cardiac.jpg"}
                alt={`${activeStory.patientName} patient recovery story`}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 40%, rgba(25,16,22,0.68) 100%)",
                }}
              />

              <button
                type="button"
                onClick={() => setVideoStory(activeStory)}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-2.5 cursor-pointer"
                aria-label={`Play recovery highlight for ${activeStory.patientName}`}
              >
                <span
                  className="animate-vpulse flex h-14 w-14 items-center justify-center rounded-full text-[#231A1F] shadow-lg transition-transform group-hover:scale-105"
                  style={{ background: "var(--grad)" }}
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
                <span className="rounded-full bg-black/65 px-3.5 py-1 text-xs text-white backdrop-blur-md">
                  Watch highlight · {activeStory.duration}
                </span>
              </button>

              <div className="absolute left-4 bottom-4 right-4 flex items-center justify-between text-white">
                <span className="text-xs font-medium uppercase tracking-widest opacity-90">
                  {activeStory.department}
                </span>
                <span className="font-dots text-sm text-[#F6C9A8]">
                  {activeStory.recoveryMetric}
                </span>
              </div>
            </div>
          </div>

          {/* Right Quote + Before/After Milestones */}
          <div className="lg:col-span-7">
            <Quote className="w-8 h-8 text-[var(--accent)] opacity-60" />
            <h3 className="font-disp mt-3 text-[24px] sm:text-[30px] font-normal leading-[1.18] text-[var(--ink)]">
              {activeStory.headline}
            </h3>
            <p className="mt-4 text-[16px] text-[var(--ink-muted)] leading-relaxed">
              &ldquo;{activeStory.quote}&rdquo;
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--ink)]">
              — {activeStory.patientName}, age {activeStory.age} ·{" "}
              <span className="text-[var(--accent)]">
                {activeStory.department}
              </span>
            </p>

            {/* Before -> After Comparison Strip */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <span className="text-[11px] font-medium uppercase tracking-widest text-[var(--ink-faint)]">
                  Before Treatment
                </span>
                <p className="mt-1 text-[14px] text-[var(--ink-muted)]">
                  {activeStory.milestoneBefore}
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--plum)] p-4 text-white">
                <span className="text-[11px] font-medium uppercase tracking-widest text-[#F6C9A8]">
                  After Aurelia Care
                </span>
                <p className="mt-1 text-[14px] text-white/95">
                  {activeStory.milestoneAfter}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(activeStory.department.split(" &")[0])
                }
                className="btn-grad inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] cursor-pointer"
              >
                Consult this department
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setVideoStory(activeStory)}
                className="text-[14px] font-medium text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--accent)] cursor-pointer"
              >
                Read full recovery timeline
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Story Video / Timeline Preview Modal */}
      {videoStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={() => setVideoStory(null)}
        >
          <div
            className="w-full max-w-[600px] rounded-[30px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{videoStory.department}</p>
                <h3 className="font-disp mt-1 text-2xl text-[var(--ink)]">
                  {videoStory.patientName}&rsquo;s Recovery Timeline
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVideoStory(null)}
                aria-label="Close story modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 rounded-2xl bg-[var(--bg)] p-5 border border-[var(--line)]">
              <p className="text-sm font-medium text-[var(--ink)]">
                Day 1 · Triage &amp; Imaging
              </p>
              <p className="text-sm text-[var(--ink-muted)]">
                {videoStory.milestoneBefore} — evaluated with zero duplicate
                paperwork and same-day specialist consultation.
              </p>
              <div className="h-px bg-[var(--line)] my-2" />
              <p className="text-sm font-medium text-[var(--mint)]">
                Outcome · {videoStory.recoveryMetric}
              </p>
              <p className="text-sm text-[var(--ink-muted)]">
                {videoStory.milestoneAfter}
              </p>
            </div>

            <p className="mt-4 text-[15px] italic text-[var(--ink-muted)]">
              &ldquo;{videoStory.quote}&rdquo;
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

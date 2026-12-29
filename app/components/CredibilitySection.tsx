"use client";

import { Award, ShieldCheck } from "lucide-react";
import { ACCREDITATIONS, TRUST_STATS } from "@/app/data/hospital-data";

export function CredibilitySection() {
  return (
    <section
      className="relative z-10 py-20 sm:py-28 text-[#F6EEF2] overflow-hidden"
      style={{ background: "var(--band-plum)" }}
    >
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="text-center max-w-[740px] mx-auto">
          <p className="eyebrow rv" style={{ color: "#F6C9A8" }}>
            CREDIBILITY, RANKINGS &amp; CLINICAL OUTCOMES
          </p>
          <h2 className="font-disp rv d1 mt-3 text-[clamp(32px,4.5vw,52px)] font-normal leading-[1.08] text-white">
            Measured safety.{" "}
            <em className="font-serif-em-light">Nationally recognized care.</em>
          </h2>
          <p className="rv d2 mt-4 text-[16.5px] text-white/75">
            Every department publishes audited outcome metrics, median triage
            times, and verified patient experience scores.
          </p>
        </div>

        {/* Dot-Matrix Key Statistics Row (yanny.space x-proof style) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_STATS.map((stat, idx) => (
            <div
              key={stat.value}
              className={`rv d${idx + 1} rounded-[26px] border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md`}
            >
              <span className="font-dots block text-[36px] sm:text-[42px] font-bold leading-none text-[#F6C9A8]">
                {stat.value}
              </span>
              <p className="mt-3 text-[14px] text-white/80 leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 5-Tier Illuminated Accreditations & Awards Ladder */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/65">
              <ShieldCheck className="w-4 h-4 text-[#E7A1B6]" />
              Accreditations &amp; Safety Distinctions
            </span>
            <span className="text-xs text-white/55 hidden sm:inline">
              Independently audited · 2026 Cycle
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ACCREDITATIONS.map((item, idx) => (
              <div
                key={item.title}
                className={`rv d${Math.min(idx + 1, 4)} relative rounded-[26px] border p-5 flex flex-col justify-between overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                  item.isMythic
                    ? "border-[#E7A1B6]/50 bg-white/[0.11]"
                    : "border-white/12 bg-white/[0.05]"
                }`}
              >
                {item.isMythic && (
                  <div
                    aria-hidden="true"
                    className="animate-halo pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-35 blur-xl"
                    style={{ background: "var(--grad)" }}
                  />
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#E7A1B6]">
                      {item.tier}
                    </span>
                    <Award
                      className={`w-4 h-4 ${
                        item.isMythic ? "text-[#F6C9A8]" : "text-white/55"
                      }`}
                    />
                  </div>
                  <h3 className="font-disp mt-4 text-[18px] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-white/70 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10">
                  <span className="font-dots text-xs text-[#F6C9A8]">
                    {item.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

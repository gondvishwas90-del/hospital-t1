"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  Palette,
  Sparkles,
  X,
} from "lucide-react";
import { CAMPUSES, DOCTORS, SPECIALTIES } from "@/app/data/hospital-data";

export type ThemeName = "day" | "ice" | "night";

interface HospitalOverlaysProps {
  bookingOpen: boolean;
  onCloseBooking: () => void;
  presetSpecialty?: string;
  presetDoctor?: string;
  presetMode?: "In-Person" | "Telehealth";
  labsOpen: boolean;
  onCloseLabs: () => void;
  tourOpen: boolean;
  onCloseTour: () => void;
  onOpenBookingFromModal: (specialty?: string) => void;
}

interface BookingModalProps {
  onClose: () => void;
  presetSpecialty?: string;
  presetDoctor?: string;
  presetMode?: "In-Person" | "Telehealth";
}

function BookingModal({
  onClose,
  presetSpecialty,
  presetDoctor,
  presetMode,
}: BookingModalProps) {
  const [specialty, setSpecialty] = useState(
    presetSpecialty || SPECIALTIES[0].name
  );
  const [doctor, setDoctor] = useState(presetDoctor || DOCTORS[0].name);
  const [visitMode, setVisitMode] = useState<"In-Person" | "Telehealth">(
    presetMode || "In-Person"
  );
  const [campus, setCampus] = useState(CAMPUSES[0].name);
  const [slot, setSlot] = useState("Tomorrow · 9:30 am");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmedId(`AUR-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[32px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">INSTANT SCHEDULING</p>
            <h3 className="font-disp mt-1 text-2xl sm:text-[28px] text-[var(--ink)]">
              Book your <em className="font-serif-em">Aurelia visit.</em>
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close booking modal"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmedId ? (
          <div className="mt-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            <p className="font-dots mt-3 text-lg font-bold text-[var(--ink)]">
              CONFIRMED · {confirmedId}
            </p>
            <h4 className="font-disp mt-1 text-xl text-[var(--ink)]">
              {visitMode} visit reserved with {doctor}
            </h4>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {specialty} · {slot}
              {visitMode === "In-Person"
                ? ` · ${campus}`
                : " · Secure Video Link sent"}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-grad mt-6 rounded-full px-6 py-2.5 text-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[var(--bg)] p-1.5 border border-[var(--line)]">
              {(["In-Person", "Telehealth"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVisitMode(mode)}
                  className={`rounded-xl py-2 text-sm font-medium transition-all cursor-pointer ${
                    visitMode === mode
                      ? "bg-[var(--plum)] text-white shadow-xs"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  {mode} Visit
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="block text-xs font-medium text-[var(--ink-muted)]">
                Specialty
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                >
                  {SPECIALTIES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Primary Care">Primary Care</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-[var(--ink-muted)]">
                Preferred Physician
                <select
                  value={doctor}
                  onChange={(e) => setDoctor(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                >
                  {DOCTORS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {visitMode === "In-Person" && (
              <label className="block text-xs font-medium text-[var(--ink-muted)]">
                Campus Location
                <select
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none"
                >
                  {CAMPUSES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <div>
              <span className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5">
                Select Time Slot
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  "Today · 4:15 pm",
                  "Tomorrow · 9:30 am",
                  "Thu · 11:00 am",
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`rounded-xl border py-2 px-2 text-xs transition-all cursor-pointer ${
                      slot === s
                        ? "border-[var(--accent)] bg-[var(--plum)] text-white"
                        : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                required
                id="booking-patient-name"
                name="patientName"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Patient full name"
                className="w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
              />
              <input
                required
                id="booking-patient-phone"
                name="patientPhone"
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="Mobile number for SMS alert"
                className="w-full rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-faint)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="btn-grad w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              Confirm Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function HospitalOverlays({
  bookingOpen,
  onCloseBooking,
  presetSpecialty,
  presetDoctor,
  presetMode,
  labsOpen,
  onCloseLabs,
  tourOpen,
  onCloseTour,
  onOpenBookingFromModal,
}: HospitalOverlaysProps) {
  const [theme, setTheme] = useState<ThemeName>("day");
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowMobileBar(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseBooking();
        onCloseLabs();
        onCloseTour();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCloseBooking, onCloseLabs, onCloseTour]);

  return (
    <>
      {/* Live Theme Switcher Pill (inspired by yanny.space/planner #thm) */}
      <div
        id="thm"
        className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-1.5 rounded-full glass-card p-1.5 shadow-xl"
        aria-label="Theme switcher"
      >
        <span className="pl-2 pr-1 text-[11px] font-medium text-[var(--ink-faint)] flex items-center gap-1">
          <Palette className="w-3.5 h-3.5" />
          Theme
        </span>
        {(
          [
            { id: "day", label: "Day", swatch: "#F6C9A8" },
            { id: "ice", label: "Ice", swatch: "#8EB8F8" },
            { id: "night", label: "Night", swatch: "#2A1D27" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all cursor-pointer ${
              theme === t.id
                ? "bg-[var(--plum)] text-white shadow-xs"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full border border-black/15"
              style={{ backgroundColor: t.swatch }}
            />
            {t.label}
          </button>
        ))}
      </div>

      {/* Mobile Sticky Bottom Buybar / Booking Bar */}
      {showMobileBar && (
        <div className="sm:hidden fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-full glass-card px-4 py-2.5 shadow-2xl border border-[var(--line-strong)]">
          <div className="leading-tight">
            <span className="block text-[13px] font-medium text-[var(--ink)]">
              Aurelia Medical
            </span>
            <span className="block text-[11px] text-[var(--ink-muted)]">
              ER Wait: ~12 min · Same-day visits
            </span>
          </div>
          <button
            type="button"
            onClick={() => onOpenBookingFromModal()}
            className="btn-grad rounded-full px-4 py-2 text-xs cursor-pointer"
          >
            Book Visit
          </button>
        </div>
      )}

      {/* Appointment Booking Modal */}
      {bookingOpen && (
        <BookingModal
          key={`${presetSpecialty ?? ""}-${presetDoctor ?? ""}-${presetMode ?? ""}`}
          onClose={onCloseBooking}
          presetSpecialty={presetSpecialty}
          presetDoctor={presetDoctor}
          presetMode={presetMode}
        />
      )}

      {/* Lab Results Portal Preview Modal */}
      {labsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={onCloseLabs}
        >
          <div
            className="w-full max-w-[540px] rounded-[30px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FlaskConical className="w-5 h-5 text-[var(--accent)]" />
                <div>
                  <p className="eyebrow">AURELIA LAB PORTAL</p>
                  <h3 className="font-disp text-2xl text-[var(--ink)]">
                    Sample Diagnostic Panel
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close lab modal"
                onClick={onCloseLabs}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  name: "Lipid & ApoB Panel",
                  value: "74 mg/dL",
                  status: "Optimal",
                },
                {
                  name: "HbA1c (3-Month Glucose)",
                  value: "5.2 %",
                  status: "Normal",
                },
                {
                  name: "hs-CRP Cardiac Marker",
                  value: "0.4 mg/L",
                  status: "Low Risk",
                },
              ].map((lab) => (
                <div
                  key={lab.name}
                  className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--ink)]">
                      {lab.name}
                    </p>
                    <p className="text-xs text-[var(--ink-faint)]">
                      Verified by Aurelia Diagnostics Lab
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-dots text-sm font-bold text-[var(--ink)] block">
                      {lab.value}
                    </span>
                    <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                      {lab.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onCloseLabs();
                onOpenBookingFromModal("Primary Care");
              }}
              className="btn-grad mt-6 w-full rounded-full py-3 text-sm cursor-pointer"
            >
              Book Blood Panel or Follow-Up
            </button>
          </div>
        </div>
      )}

      {/* Virtual Tour Modal */}
      {tourOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
          onClick={onCloseTour}
        >
          <div
            className="w-full max-w-[580px] rounded-[30px] border border-[var(--line-strong)] bg-[var(--surface-solid)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[var(--accent)]" />
                <div>
                  <p className="eyebrow">PATIENT JOURNEY PREVIEW</p>
                  <h3 className="font-disp text-2xl text-[var(--ink)]">
                    How a visit at Aurelia feels
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close tour modal"
                onClick={onCloseTour}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  step: "01 · Arrival or Video Triage",
                  detail:
                    "Check in digitally from your phone—no clipboard stacks or repeated insurance forms.",
                },
                {
                  step: "02 · Connected Diagnostics",
                  detail:
                    "Imaging and blood panels happen steps away and land directly on your doctor's screen.",
                },
                {
                  step: "03 · Clear Recovery Plan",
                  detail:
                    "Walk out with prescriptions sent, follow-up slots booked, and a 24/7 nurse chat line.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4"
                >
                  <p className="font-dots text-xs font-bold text-[var(--accent)]">
                    {item.step}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onCloseTour();
                onOpenBookingFromModal();
              }}
              className="btn-grad mt-6 w-full rounded-full py-3 text-sm cursor-pointer"
            >
              Book Your First Visit
            </button>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import { ScrollRevealObserver } from "./ScrollRevealObserver";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { QuickCareSection } from "./QuickCareSection";
import { SpecialtiesSection } from "./SpecialtiesSection";
import { CredibilitySection } from "./CredibilitySection";
import { PatientStoriesSection } from "./PatientStoriesSection";
import { HealthNewsSection } from "./HealthNewsSection";
import { FooterAndLocations } from "./FooterAndLocations";
import { HospitalOverlays } from "./HospitalOverlays";

export function HospitalHomepage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetSpecialty, setPresetSpecialty] = useState<string | undefined>();
  const [presetDoctor, setPresetDoctor] = useState<string | undefined>();
  const [presetMode, setPresetMode] = useState<
    "In-Person" | "Telehealth" | undefined
  >();
  const [labsOpen, setLabsOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const openBooking = (
    specialty?: string,
    doctor?: string,
    mode?: "In-Person" | "Telehealth"
  ) => {
    setPresetSpecialty(specialty);
    setPresetDoctor(doctor);
    setPresetMode(mode);
    setBookingOpen(true);
  };

  return (
    <div className="relative min-h-screen">
      {/* Ambient background glow + subtle noise texture */}
      <div className="bgfx" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <ScrollRevealObserver />

      <Navbar onOpenBooking={(spec) => openBooking(spec)} />

      <main>
        <HeroSection
          onOpenBooking={(spec, doc) => openBooking(spec, doc)}
          onOpenTour={() => setTourOpen(true)}
        />

        <QuickCareSection
          onOpenBooking={(spec, doc, mode) => openBooking(spec, doc, mode)}
          onOpenLabs={() => setLabsOpen(true)}
        />

        <SpecialtiesSection
          onOpenBooking={(spec, doc) => openBooking(spec, doc)}
        />

        <CredibilitySection />

        <PatientStoriesSection onOpenBooking={(spec) => openBooking(spec)} />

        <HealthNewsSection onOpenBooking={(spec) => openBooking(spec)} />
      </main>

      <FooterAndLocations onOpenBooking={(spec) => openBooking(spec)} />

      <HospitalOverlays
        bookingOpen={bookingOpen}
        onCloseBooking={() => setBookingOpen(false)}
        presetSpecialty={presetSpecialty}
        presetDoctor={presetDoctor}
        presetMode={presetMode}
        labsOpen={labsOpen}
        onCloseLabs={() => setLabsOpen(false)}
        tourOpen={tourOpen}
        onCloseTour={() => setTourOpen(false)}
        onOpenBookingFromModal={(spec) => openBooking(spec)}
      />
    </div>
  );
}

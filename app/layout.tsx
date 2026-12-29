import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Outfit,
  Doto,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-disp",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const doto = Doto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dots",
});

export const metadata: Metadata = {
  title: "Aurelia Medical Center · Compassionate Care, Connected Around You",
  description:
    "24/7 Emergency, Telehealth, Primary Care, and Centers of Excellence in Cardiology, Oncology, Orthopedics, Neurology, and Pediatrics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="day"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${outfit.variable} ${doto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

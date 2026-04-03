import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mendly — Wound Healing Intelligence",
  description: "AI-powered wound monitoring and triage for clinicians and patients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

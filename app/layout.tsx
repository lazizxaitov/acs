import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACS Exploration — From Outcrop to Feasibility",
  description:
    "Field-driven geological consulting and operational services across Central Asia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

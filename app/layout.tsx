import type { Metadata } from "next";
import { Zilla_Slab, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Zilla_Slab({
  variable: "--font-display",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Los Reyes Tire Shop | New & Used Tires, Downtown San Diego — In & Out Fast",
  description:
    "Downtown San Diego's honest tire shop. New and used tires of every brand and size at fair prices, mounted fast — often in and out in 15 to 20 minutes. Open 7 days. 4.7 stars across 120 reviews.",
  openGraph: {
    title: "Los Reyes Tire Shop | New & Used Tires — In & Out Fast",
    description:
      "Honest new & used tires in downtown San Diego. Fast turnaround, fair prices, open 7 days a week.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

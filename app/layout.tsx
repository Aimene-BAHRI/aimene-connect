import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Aimene Tourisme | Digital Business Card",
  description: "Premium travel agency landing card for calls, WhatsApp bookings, offers, and directions.",
  metadataBase: new URL("https://aimene-connect.vercel.app"),
  openGraph: {
    title: "Aimene Tourisme",
    description: "Your trusted travel partner.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Aimene Tourisme",
    description: "Your trusted travel partner."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${spaceGrotesk.variable} font-body`}>{children}</body>
    </html>
  );
}

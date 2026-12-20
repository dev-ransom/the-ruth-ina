import type { Metadata, Viewport } from "next";
import { Caveat, Courier_Prime, Newsreader } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

// Handwriting: titles, captions, notes, the letter.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Typewriter: labels, dates, buttons.
const courier = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Body text.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: profile.siteTitle,
  description: profile.tagline,
  openGraph: {
    title: profile.siteTitle,
    description: profile.tagline,
    type: "website",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F3ECDF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${caveat.variable} ${courier.variable} ${newsreader.variable} antialiased`}>
      <body>
        <a
          href="#art-of-being"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-card"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

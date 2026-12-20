import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader, Playfair_Display, UnifrakturMaguntia } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

// Body text: a newspaper serif.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Headlines: high-contrast display serif.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

// Masthead only.
const masthead = UnifrakturMaguntia({
  variable: "--font-masthead",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
  themeColor: "#F3EEE4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${newsreader.variable} ${playfair.variable} ${masthead.variable} ${manrope.variable} antialiased`}>
      <body>
        <a
          href="#art-of-being"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

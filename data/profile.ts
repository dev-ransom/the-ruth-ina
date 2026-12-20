import type { Profile } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  PROFILE  ·  the basics shown across the whole site
 * ─────────────────────────────────────────────────────────────
 *  HERO PORTRAIT: put a portrait at /public/images/ruthina/hero.jpg
 *  and change `src: null` to `src: "/images/ruthina/hero.jpg"`.
 *  A tall portrait (roughly 4:5 or 3:4) looks best.
 *
 *  MUSIC: put a romantic instrumental you are allowed to use at
 *  /public/audio/music.mp3. If the file is missing the button
 *  says "Music unavailable" instead of breaking. Set to null to hide it.
 */
export const profile: Profile = {
  name: "RuthIna",
  siteTitle: "The Art of Being RuthIna",
  tagline: "A celebration of the heart, the woman, and every beautiful thing in between.",
  birthday: "December 24",
  openingLine:
    "There are people who make the world a little softer simply by being in it. RuthIna is one of them.",
  heroPortrait: {
    src: null,
    alt: "Portrait of RuthIna",
    shape: "portrait",
    placeholderLabel: "hero.jpg",
  },
  musicSrc: "/audio/music.mp3",
  musicTitle: "A soft instrumental for her day",
};

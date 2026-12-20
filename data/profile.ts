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

  // ── Front page of the newspaper ──────────────────────────────
  frontPage: {
    masthead: "The RuthIna Times",
    edition: "Special Birthday Edition",
    price: "Priceless",
    headline: "Local Woman Makes the World a Little Softer Simply by Being in It",
    standfirst:
      "Friends confirm she is kind, brilliant, faithful, hilarious and occasionally impossible. Our reporters investigate.",
    // ✎ Rewrite freely. Keep it to things that are true about her.
    lead: [
      "There are people who make the world a little softer simply by being in it. RuthIna is one of them, and on this day the paper has cleared every page to say so.",
      "In this edition: a full profile of the woman herself, a photo desk of her best frames, an investigation into her beautiful contradictions, letters from the people who love her, a forecast for the year ahead, and a personal letter from her best friend.",
    ],
    photoCaption: "RuthIna, photographed being entirely herself.", // ✎ caption for the hero photo
  },
};

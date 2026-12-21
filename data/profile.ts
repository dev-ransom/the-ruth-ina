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
    src: "/images/ruthina/hero.jpg",
    alt: "Close-up of RuthIna in a red headscarf, chin resting on her hand, glancing to the side",
    shape: "portrait",
    placeholderLabel: "hero.jpg",
  },
  musicSrc: "/audio/music.mp3",
  musicTitle: "Volume of the Book · Moses Akoh ft. Theophilus Sunday",

  // ── Cover page of the scrapbook ──────────────────────────────
  cover: {
    photoCaption: "the birthday girl ♡", // ✎ handwritten caption under the hero photo
    note: "for my best friend, on her day", // ✎ little sticky note on the cover
    // Two small photos tucked beside the portrait. Add files and set `src`.
    extraPhotos: [
      { src: "/images/ruthina/cover-1.jpg", alt: "Two childhood photos of RuthIna in a yellow dress", shape: "portrait" },
      { src: "/images/ruthina/cover-2.jpg", alt: "RuthIna with long braids, smiling and waving at the camera", shape: "tall" },
    ],
  },

};

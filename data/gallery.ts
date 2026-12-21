import type { GalleryCategory, GalleryItem } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  THE GALLERY OF HER
 * ─────────────────────────────────────────────────────────────
 *  HOW TO ADD A REAL PHOTO
 *   1. Put the photo in /public/images/ruthina/  (e.g. gallery-01.jpg)
 *      Tip: export around 1600px on the long side, JPG quality ~80.
 *   2. Change that item's `src: null` to `src: "/images/ruthina/gallery-01.jpg"`.
 *   3. Write a real `alt` (what is in the photo), and optionally a
 *      `caption` and `date`.
 *   4. Set `shape` to match the photo: "portrait", "tall", "landscape" or "square".
 *
 *  Add or remove items freely. Every item needs one of the categories below.
 */
export const galleryCategories: GalleryCategory[] = [
  "Her Beautiful Moments",
  "The Many Faces of RuthIna",
  "Elegance in Every Frame",
  "The Candid Collection",
  "Simply Being Herself",
];

// ✎ Captions are optional. Add a `caption` or `date` to any item.
export const gallery: GalleryItem[] = [
  {
    id: "photo-01",
    category: "Her Beautiful Moments",
    photo: { src: "/images/ruthina/hero.jpg", alt: "Close-up of RuthIna in a red headscarf, chin resting on her hand", shape: "tall" },
  },
  {
    id: "photo-02",
    category: "Elegance in Every Frame",
    photo: { src: "/images/ruthina/gallery-01.jpg", alt: "RuthIna in a black printed dress against a peach wall, hand to her face, photographed from below", shape: "tall" },
  },
  {
    id: "photo-03",
    category: "The Many Faces of RuthIna",
    photo: { src: "/images/ruthina/gallery-04.jpg", alt: "RuthIna with long braids covering her mouth with her hand, in warm yellow light", shape: "tall" },
    caption: "caught mid-giggle",
  },
  {
    id: "photo-04",
    category: "Her Beautiful Moments",
    photo: { src: "/images/ruthina/gallery-03.jpg", alt: "Selfie of RuthIna in a white top and patterned headband, outdoors", shape: "tall" },
  },
  {
    id: "photo-05",
    category: "Simply Being Herself",
    photo: { src: "/images/ruthina/cover-1.jpg", alt: "Two childhood photos of RuthIna in a yellow dress", shape: "portrait" },
    caption: "little RuthIna", // ✎ change if this isn't her
  },
  {
    id: "photo-06",
    category: "The Candid Collection",
    photo: { src: "/images/ruthina/cover-2.jpg", alt: "RuthIna with long braids, smiling and waving at the camera", shape: "tall" },
  },
  {
    id: "photo-07",
    category: "Elegance in Every Frame",
    photo: { src: "/images/ruthina/gallery-02.jpg", alt: "RuthIna in a white top under a grey sky, smiling with one hand raised", shape: "tall" },
  },
  {
    id: "photo-08",
    category: "The Many Faces of RuthIna",
    photo: { src: "/images/ruthina/gallery-05.jpg", alt: "Black and white photo of RuthIna covering her mouth with her hand", shape: "tall" },
    caption: "same giggle, in black & white",
  },
];

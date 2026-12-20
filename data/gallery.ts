import type { GalleryCategory, GalleryItem, PhotoShape } from "@/types";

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

const shapes: PhotoShape[] = ["portrait", "landscape", "tall", "square", "portrait", "landscape"];

function placeholder(n: number, category: GalleryCategory): GalleryItem {
  const num = String(n).padStart(2, "0");
  return {
    id: `photo-${num}`,
    category,
    photo: {
      src: null,
      alt: `RuthIna, photograph ${num}`,
      shape: shapes[n % shapes.length],
      placeholderLabel: `gallery-${num}.jpg`,
    },
    caption: undefined, // e.g. "Golden hour, laughing at something I said"
    date: undefined, // e.g. "Summer 2023"
  };
}

// Replace these placeholders with real entries. Example of a finished one:
// {
//   id: "photo-01",
//   category: "Her Beautiful Moments",
//   photo: { src: "/images/ruthina/gallery-01.jpg", alt: "RuthIna smiling in a cream dress by a window", shape: "portrait" },
//   caption: "The light was jealous of her.",
//   date: "2024",
// },
export const gallery: GalleryItem[] = [
  placeholder(1, "Her Beautiful Moments"),
  placeholder(2, "Elegance in Every Frame"),
  placeholder(3, "The Candid Collection"),
  placeholder(4, "The Many Faces of RuthIna"),
  placeholder(5, "Simply Being Herself"),
  placeholder(6, "Her Beautiful Moments"),
  placeholder(7, "The Many Faces of RuthIna"),
  placeholder(8, "Elegance in Every Frame"),
  placeholder(9, "The Candid Collection"),
  placeholder(10, "Simply Being Herself"),
  placeholder(11, "Her Beautiful Moments"),
  placeholder(12, "The Many Faces of RuthIna"),
];

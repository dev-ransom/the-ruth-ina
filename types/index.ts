/**
 * Shared content types. All personal content lives in /data and follows these shapes.
 */

/** Shape hint so frames reserve the right space before an image loads (no layout shift). */
export type PhotoShape = "portrait" | "landscape" | "square" | "tall";

export interface Photo {
  /**
   * Path under /public, e.g. "/images/ruthina/hero.jpg".
   * Leave as `null` to show an elegant labelled placeholder until the real photo is added.
   */
  src: string | null;
  /** Describe what is in the photo for screen readers. */
  alt: string;
  shape: PhotoShape;
  /** File name the placeholder tells you to add (only used while `src` is null). */
  placeholderLabel?: string;
}

export interface Profile {
  name: string;
  siteTitle: string;
  tagline: string;
  /** Display string only, e.g. "December 24". No year is shown. */
  birthday: string;
  openingLine: string;
  heroPortrait: Photo;
  /** Romantic instrumental. Must be licensed or your own. `null` hides the music button. */
  musicSrc: string | null;
  musicTitle: string;
  /** Cover page of the scrapbook. */
  cover: {
    /** Handwritten caption under the hero polaroid. */
    photoCaption: string;
    /** Little handwritten note on the cover. */
    note: string;
    /** Two small extra polaroids on the cover (use an empty array to hide). */
    extraPhotos: Photo[];
  };
}

export interface Quality {
  id: string;
  title: string;
  /** Short italic line shown on the wall label. */
  epigraph: string;
  /** Longer reveal text. */
  note: string;
}

export type GalleryCategory =
  | "Her Beautiful Moments"
  | "The Many Faces of RuthIna"
  | "Elegance in Every Frame"
  | "The Candid Collection"
  | "Simply Being Herself";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  photo: Photo;
  caption?: string;
  /** Free text, e.g. "Summer 2023". Optional. */
  date?: string;
}

export interface Contradiction {
  id: string;
  exhibit: string;
  title: string;
  description: string;
  /** Tongue-in-cheek "evidence" bullets. */
  evidence: string[];
  /** The sweet truth revealed on interaction. */
  verdict: string;
}

export interface Wish {
  id: string;
  name: string;
  relationship?: string;
  message: string;
  photo?: Photo;
  /**
   * Must be `true` before the note is shown publicly.
   * Only set it once the contributor has said it's okay to publish.
   */
  permissionToPublish: boolean;
}

export interface FutureChapter {
  id: string;
  numeral: string;
  title: string;
  intro: string;
  items: string[];
}

export interface Letter {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  voiceNote: {
    /** e.g. "/audio/voice-note.mp3". `null` hides the player. */
    src: string | null;
    label: string;
  };
}

import type { Wish } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  THROUGH THE EYES OF OTHERS  ·  notes from friends and family
 * ─────────────────────────────────────────────────────────────
 *  Collect messages privately (WhatsApp, email, a form), then paste
 *  them here. A note only appears on the site when
 *  `permissionToPublish: true`. Please ask each person first.
 *
 *  Optional photo: put it in /public/images/ruthina/wishes/ and add
 *  photo: { src: "/images/ruthina/wishes/ada.jpg", alt: "Ada", shape: "square" }
 *
 *  While no notes are published, the section shows a graceful
 *  "notes are on their way" state instead of an empty space.
 *
 *  Later, if you want people to submit online, this array can be
 *  replaced with a fetch from Supabase that returns the same Wish shape.
 */
export const wishes: Wish[] = [
  // {
  //   id: "ada",
  //   name: "Ada",
  //   relationship: "Sister",
  //   message: "Write their exact words here.",
  //   permissionToPublish: true,
  // },
];

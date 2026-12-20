import type { FutureChapter } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  A THOUSAND BEAUTIFUL POSSIBILITIES  ·  hopes for her future
 * ─────────────────────────────────────────────────────────────
 *  These are hopes and prayers *from you*, not claims about her plans.
 *  The "Dreams she's chasing" chapter is left for you to fill with
 *  things she has actually told you she wants. Keep 3 to 5 items each.
 */
export const futureChapters: FutureChapter[] = [
  {
    id: "prayers",
    numeral: "I",
    title: "Prayers and Wishes",
    intro: "What I'm asking for, on your behalf.",
    items: [
      "That God's peace guards your heart, especially on the loud days.",
      "That every door meant for you opens at exactly the right time.",
      "That joy finds you often, and stays longer than it used to.",
      "That you are surrounded by people who love you well.",
    ],
  },
  {
    id: "dreams",
    numeral: "II",
    title: "Dreams Worth Chasing",
    intro: "For every dream you carry, spoken and unspoken.",
    items: [
      // Replace with her real dreams, in your words. For now these stay general:
      "Every dream you've whispered out loud, and the ones you haven't yet.",
      "The courage to go after them without waiting for permission.",
      "Work that makes you proud and leaves room for rest.",
    ],
  },
  {
    id: "experiences",
    numeral: "III",
    title: "Experiences I Hope You Have",
    intro: "Not a bucket list. Just a few beautiful things I hope life gives you.",
    items: [
      "Mornings with nowhere to be.",
      "New places that make you gasp a little.",
      "Laughter that leaves you out of breath.",
      "A season that feels like an answered prayer.",
    ],
  },
  {
    id: "believe",
    numeral: "IV",
    title: "Never Stop Believing",
    intro: "Read these on the days you forget.",
    items: [
      "You are fearfully and wonderfully made.",
      "Your softness is a strength, not a weakness.",
      "You are allowed to take up space.",
      "You are so much more than enough.",
    ],
  },
  {
    id: "next-chapter",
    numeral: "V",
    title: "For Your Next Chapter",
    intro: "A little encouragement for the year ahead.",
    items: [
      "Be brave with your dreams and gentle with yourself.",
      "Keep your heart open, even when it's easier not to.",
      "Trust the timing. Keep showing up.",
      "The best is genuinely still ahead of you.",
    ],
  },
];

export const futureVerse = {
  // Optional scripture or quote shown above the chapters. Set to null to hide.
  text: "For I know the plans I have for you, plans to give you hope and a future.",
  source: "Jeremiah 29:11",
};

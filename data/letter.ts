import type { Letter } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  A LETTER FROM ME  ·  the emotional centrepiece
 * ─────────────────────────────────────────────────────────────
 *  ✎ REPLACE THIS DRAFT WITH YOUR OWN LETTER.
 *  The paragraphs below are a gentle starting draft based only on what
 *  you said about her. They contain no invented memories. Rewrite freely;
 *  each string in `paragraphs` is one paragraph.
 *
 *  VOICE NOTE: record yourself (phone voice memo is fine), export as MP3,
 *  save it as /public/audio/voice-note.mp3. If the file is missing, the
 *  player shows a soft "not available" message. Set `src: null` to hide it.
 */
export const letter: Letter = {
  greeting: "Dear RuthIna,",
  paragraphs: [
    "I've been your friend for years now, and I still haven't found a simple way to explain what you mean to me. So I built you this instead.",
    "You are kind in ways most people never notice, and strong in ways you rarely talk about. You are funny, you are brilliant, you are ambitious, and you carry your faith with a grace that makes the people around you want to be better.",
    "And yes, you are stubborn. You are sometimes annoying. You get jealous in the most elegant way possible. I wouldn't trade a single one of those things, because they are part of you, and you are one of my favourite people in the world.",
    "I hope this year is gentle with you. I hope it surprises you. I hope you finally see yourself the way the people who love you see you.",
  ],
  closing:
    "You are deeply loved, wonderfully made, and appreciated in more ways than words can capture. Happy birthday, RuthIna. The world is a little more beautiful with you in it.",
  signature: "Always, your best friend", // ✎ sign with your name
  voiceNote: {
    src: "/audio/voice-note.mp3",
    label: "A few words, in my own voice",
  },
};

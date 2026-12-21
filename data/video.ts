/**
 * ─────────────────────────────────────────────────────────────
 *  HOME MOVIE  ·  a video of her, shown in the photo album
 * ─────────────────────────────────────────────────────────────
 *  1. Export the video as MP4 (H.264). Keep it short and light:
 *     ideally under ~30 MB, 1080p or 720p. (HandBrake's "Fast 1080p30"
 *     preset or any phone editor's "medium" export works.)
 *  2. Save it as /public/video/her.mp4
 *  3. Optional: save a still frame as /public/video/her-poster.jpg
 *     and it shows before she presses play.
 *
 *  Set `src: null` to hide the whole video block.
 *  It never autoplays; background music pauses while it plays.
 */
export const homeMovie = {
  src: "/video/her.mp4" as string | null,
  poster: null as string | null, // e.g. "/video/her-poster.jpg"
  title: "a little home movie",
  caption: "press play ♡", // ✎ handwritten caption under the video
  /** "landscape" (16:9) or "portrait" (9:16, e.g. a phone video). */
  orientation: "landscape" as "landscape" | "portrait",
};

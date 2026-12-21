# The Art of Being RuthIna

A personalised, single-page birthday scrapbook website (Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide). Polaroids, washi tape, sticky notes and handwriting (Caveat), typewriter labels (Courier Prime) and Newsreader body text.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploy to Vercel

Import this repository in Vercel. No environment variables are needed. The page is fully static.

## Where to put your content

All personal text lives in `/data`. Components never need editing for content.

| What | File | Notes |
| --- | --- | --- |
| Name, tagline, opening line, hero portrait, cover photos & note, music path | `data/profile.ts` | Hero photo: `public/images/ruthina/hero.jpg`; two small cover photos `cover-1.jpg`, `cover-2.jpg` |
| Nine personality qualities | `data/qualities.ts` | Rewrite in your own words |
| Gallery photos, captions, dates, categories | `data/gallery.ts` | Photos go in `public/images/ruthina/` |
| Beautiful Contradictions (teasing exhibits) | `data/contradictions.ts` | Swap in real inside jokes |
| Notes from friends and family | `data/wishes.ts` | Only shown when `permissionToPublish: true` |
| Hopes, prayers, future wishes, verse | `data/future.ts` | |
| Your letter and voice note path | `data/letter.ts` | **Replace the draft letter with your own** |
| Cake candles and final message | `data/finale.ts` | |
| Home movie (video of her) | `data/video.ts` | `public/video/her.mp4`, optional poster image |

### Assets still needed

- `public/images/ruthina/hero.jpg` – a portrait (about 4:5).
- `public/images/ruthina/cover-1.jpg`, `cover-2.jpg` – two small square-ish photos for the cover collage.
- `public/images/ruthina/gallery-01.jpg` … `gallery-12.jpg` – export around 1600px on the long side, JPG ~80% quality. Update `alt`, `shape`, and optionally `caption` / `date` for each.
- `public/video/her.mp4` – a short video of her (MP4/H.264, ideally under ~30 MB).
- `public/audio/music.mp3` – a romantic instrumental you are licensed to use.
- `public/audio/voice-note.mp3` – your personal voice recording.
- Your own letter text in `data/letter.ts`, and your name in its `signature`.
- Friends' and family's messages (with their permission) in `data/wishes.ts`.

Until they're added, photos show labelled placeholders and the audio controls show a gentle "unavailable" state instead of breaking.

## Accessibility & motion

- Respects `prefers-reduced-motion` (Framer `MotionConfig reducedMotion="user"` plus CSS fallbacks).
- Keyboard: every interaction is a real button; the gallery lightbox supports ←/→, Escape and traps focus.
- Audio never autoplays. Playing the voice note pauses background music.

## Later: online wish submissions

`data/wishes.ts` exports a plain `Wish[]`. To collect notes online later, fetch rows with the same shape from Supabase in `components/sections/ThroughOthers.tsx` (keep the `permissionToPublish` filter).

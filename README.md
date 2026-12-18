# 🥔 Potato Birthday Website (Grand, Multi-Page)

A cinematic, page-by-page birthday surprise hosted by an animated potato that
waves, sings, dances, and finally gets emotional. No scrolling — each page is
full-screen with a Next button and page transitions.

Built with React + Vite + Tailwind + Framer Motion + react-router.

## Run it

```bash
npm install
npm run dev
```

Open the printed `localhost` link.

## The flow

Tap-to-next pages (no scroll):
1. Cover — loading gag + "Tap to begin" (unlocks sound)
2. Greeting — big "Happy Birthday" + confetti + balloons + waving potato
3. Wishes — potato SINGS with floating music notes
4. Unlock — fake login gag (any password works)
5. Pickup — tap the dancing potato for cheesy lines
6. Memories — photo carousel (arrows to flip)
7. Cake — tap the candles to blow them out 🎂

Then it opens the FINALE — ONE page you SCROLL through, section by
section, and each section crossfades to its OWN music:
- The turn (soft)  →  Letter (types out)  →  Reasons  →  Goodbye + replay

====================================================================
##  👉 WHERE TO PUT YOUR STUFF  (ye padho)
====================================================================

### 1. Her name + all text
Edit ONE file: `src/app/constants/content.js`
Change `HER_NAME`, the letter, pickup lines, reasons, song lines, etc.

### 2. PHOTOS  📷
- Folder: `public/photos/`
- Names:  `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`, `5.jpg`
- Format: `.jpg` (or `.png` — but then update the names in content.js)
- Square photos look best. Missing photos just show a potato placeholder.
- Want more/less? Edit the `memories` list in content.js.

### 3. MUSIC / SONGS  🎵
- Folder: `public/music/`
- Names + when they play:
  - `fun.mp3`       → cover, pickup lines, memories (playful)
  - `birthday.mp3`  → wishes (singing) + cake
  - FINALE — har scroll section ka ALAG track:
    - `turn.mp3`     → "the turn" section
    - `letter.mp3`   → letter section
    - `reasons.mp3`  → reasons section
    - `goodbye.mp3`  → goodbye section
- Format: `.mp3` (best support). No files = site still runs, just silent.
- Sound unlocks on the first tap ("Tap to begin") — phone autoplay rule.
- Finale me jaise-jaise scroll karoge, music apne aap crossfade hoga.

## Folder structure (feature-based, like your reference repo)

```
src/
├── app/
│   ├── constants/content.js      # ALL editable content
│   ├── layouts/PageLayout.jsx    # full-screen page frame + nav
│   └── routes/AppRoutes.jsx, pages.js
├── config/audioManager.js        # Howler crossfade
├── shared/
│   ├── components/  Potato, SpeechBubble, Balloons, MusicNotes, Particles, ProgressDots
│   └── hooks/useFlow.js          # Next / Back navigation
└── features/                     # one folder per page
    ├── cover/ greeting/ wishes/ login-gag/ pickup-lines/
    └── memories/ cake/ letter/ reasons/ send-off/
        └── ui/pages/*.jsx
```

## Deploy (free, shareable link)

Push to GitHub → import on **Vercel** or **Netlify**.
Build command `npm run build`, output folder `dist`.
(Uses HashRouter, so refresh/links work on any static host.)

Made with 🤎 and one potato.

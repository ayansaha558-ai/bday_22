import { useEffect, useRef } from "react";

import ScrollSection from "../../../../shared/components/ScrollSection";
import MemoryBoard from "../../../../shared/components/MemoryBoard";
import ReasonsBoard from "../../../../shared/components/ReasonsBoard";
import NoteBoard from "../../../../shared/components/NoteBoard";
import LetterBoard from "../../../../shared/components/LetterBoard";
import CelebrationBoard from "../../../../shared/components/CelebrationBoard";
import { useFlow } from "../../../../shared/hooks/useFlow";
import { preloadSrcs } from "../../../../config/audioManager";
import {
  memories,
  reasonsPhotos,
  notePhotos,
  letterPhotos,
  letter,
  celebration,
} from "../../../../app/constants/content";

/*
 * The finale is ONE continuous page you scroll through — not 5 separate
 * screens. Instead of each section owning a hard-edged gradient block (which
 * made a visible seam "jump up" at every boundary), the whole scroll is a
 * single sky-like gradient that flows through the SAME colours the sections
 * always used: dawn pink → warm blush → dusk purple → sunrise peach. Each
 * board simply floats on top of that one canvas, so scrolling feels like one
 * uninterrupted page gently changing light.
 */

// Continuous canvas — the original per-section colours, now melting into
// each other across the full 5-section scroll (no hard seams, no string).
const SKY =
  "linear-gradient(180deg," +
  "#ffdcea 0%," + // memories — top
  "#ffe8d8 12%," +
  "#f3d9e6 20%," + // reasons
  "#f7d9c4 30%," +
  "#f6c9d6 40%," + // note
  "#f3b0c4 48%," +
  "#2b2142 60%," + // letter — dusk
  "#4a3a63 70%," +
  "#6a4a8a 80%," + // celebration — nightfall → sunrise
  "#d98fae 91%," +
  "#ffc9a0 100%)";

export default function FinalePage() {
  const rootRef = useRef(null);
  const { goBack } = useFlow();

  // Preload every photo's song the moment the finale opens (memories first, in
  // view-order) so tapping a photo starts its music INSTANTLY — before the
  // photo finishes growing — instead of waiting on a first-tap download.
  useEffect(() => {
    preloadSrcs([
      ...memories.map((m) => m.music),
      ...reasonsPhotos.map((m) => m.music),
      ...notePhotos.map((m) => m.music),
      ...letterPhotos.map((m) => m.music),
      celebration.music,
    ]);
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative h-[100svh] w-full overflow-y-scroll scroll-smooth"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      <button
        onClick={goBack}
        aria-label="Back"
        className="fixed top-5 left-5 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur transition hover:bg-white/20 active:scale-90"
      >
        ‹
      </button>

      {/* ONE continuous canvas holding every section */}
      <div style={{ background: SKY }}>
        {/* 1 — memories */}
        <ScrollSection track="memories" rootRef={rootRef}>
          <MemoryBoard items={memories} />
        </ScrollSection>

        {/* 2 — reasons */}
        <ScrollSection track="reasons" rootRef={rootRef}>
          <ReasonsBoard items={reasonsPhotos} />
        </ScrollSection>

        {/* 3 — a note */}
        <ScrollSection track="note" rootRef={rootRef}>
          <NoteBoard items={notePhotos} />
        </ScrollSection>

        {/* 4 — letter from my heart */}
        <ScrollSection track="letterbg" rootRef={rootRef}>
          <LetterBoard items={letterPhotos} letter={letter} />
        </ScrollSection>

        {/* 5 — celebration */}
        <ScrollSection track="celebration" rootRef={rootRef}>
          <CelebrationBoard data={celebration} rootRef={rootRef} />
        </ScrollSection>
      </div>
    </div>
  );
}

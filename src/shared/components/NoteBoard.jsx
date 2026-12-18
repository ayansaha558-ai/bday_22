import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PhotoLightbox from "./PhotoLightbox";
import { playSrc, resumeSection } from "../../config/audioManager";

/*
 * EXACT reference UI for "a little note": the decorated board is the
 * background image (public/note-board-bg.png) with the note text baked in.
 * The user's photos fill the empty white frames. Click → the photo enlarges
 * out of where you tapped, with its own music. When nothing is open, the
 * section's own "note" background music plays.
 *
 * SLOTS = each empty white frame, measured from the image (1600×672).
 */
const SLOTS = [
  { x: 13.75, y: 25.45, w: 6.94, h: 17.26 }, // left — upper
  { x: 3.25, y: 40.03, w: 8.31, h: 20.09 }, // left — top-left
  { x: 13.31, y: 49.4, w: 7.25, h: 17.11 }, // left — middle
  { x: 8.19, y: 69.35, w: 7.06, h: 16.22 }, // left — bottom
  { x: 79.69, y: 28.87, w: 7.19, h: 16.37 }, // right — top
  { x: 86.13, y: 39.88, w: 8.0, h: 18.45 }, // right — upper-right
  { x: 81.19, y: 57.29, w: 7.06, h: 16.37 }, // right — middle
  { x: 89.5, y: 60.12, w: 6.5, h: 15.33 }, // right — lower
];

// photo fills most of the empty white frame (small border inset)
const IX = 0.08, IT = 0.08, WF = 0.84, HF = 0.78;

function PhotoSlot({ slot, item, onPick }) {
  const [broken, setBroken] = useState(false);
  if (!item) return null;
  const btnStyle = { left: `${slot.x}%`, top: `${slot.y}%`, width: `${slot.w}%`, height: `${slot.h}%` };
  const imgStyle = { left: `${IX * 100}%`, top: `${IT * 100}%`, width: `${WF * 100}%`, height: `${HF * 100}%` };
  return (
    <motion.button
      onClick={onPick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="absolute z-10 cursor-pointer"
      style={btnStyle}
      aria-label="Open photo"
    >
      {!broken && (
        <img
          src={item.src}
          alt=""
          onError={() => setBroken(true)}
          loading="lazy"
          decoding="async"
          className="absolute overflow-hidden rounded-[2px] object-cover"
          style={imgStyle}
        />
      )}
    </motion.button>
  );
}

export default function NoteBoard({ items = [] }) {
  const [picked, setPicked] = useState(null);
  const [origin, setOrigin] = useState(null);

  // Photo click → section music PAUSES (position kept) + photo's own song plays;
  // close → section song RESUMES from exactly where it paused.
  const pick = (i, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setPicked(i);
    playSrc(items[i].music);
  };
  const close = () => {
    setPicked(null);
    resumeSection();
  };

  return (
    <div className="relative mx-auto w-full" style={{ cursor: "pointer" }}>
      <img src="/note-board-bg.png" alt="a little note" className="block w-full select-none" draggable={false} />

      {SLOTS.map((slot, i) => (
        <PhotoSlot key={i} slot={slot} item={items[i]} onPick={(e) => pick(i, e)} />
      ))}

      <AnimatePresence>
        {picked !== null && items[picked] && (
          <PhotoLightbox item={items[picked]} color="#f7b5c4" origin={origin} onClose={close} />
        )}
      </AnimatePresence>
    </div>
  );
}

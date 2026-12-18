import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PhotoLightbox from "./PhotoLightbox";
import { playSrc, resumeSection } from "../../config/audioManager";

/*
 * EXACT reference UI: the pink decorated board is the background image
 * (public/memory-board-bg.png). The user's photos are slotted precisely over
 * the 7 drawn frames. Click a photo → it "picks up" off the board (enlarges
 * out of exactly where you tapped) and plays its own music. Cursor is a hand
 * over the whole board.
 *
 * SLOTS = each drawn frame's inner photo-square, measured from the image
 * (1584×672), as % of the image box.
 */
const SLOTS = [
  { x: 28.03, y: 38.99, w: 2.84, h: 6.4 }, // where it began
  { x: 39.9, y: 39.14, w: 2.78, h: 6.25 }, // our first trip
  { x: 57.26, y: 39.14, w: 2.84, h: 6.25 }, // that silly day
  { x: 69.76, y: 38.99, w: 2.78, h: 6.4 }, // just us
  { x: 35.48, y: 60.57, w: 3.28, h: 7.74 }, // golden hour
  { x: 48.36, y: 60.27, w: 3.54, h: 8.18 }, // my favourite
  { x: 61.17, y: 60.42, w: 3.41, h: 7.89 }, // forever to go
];

// inset so the photo sits inside the cream square (not over the white border/lip)
const IX = 0.12, IT = 0.08, WF = 0.76, HF = 0.66;

function PhotoSlot({ slot, item, onPick }) {
  const [broken, setBroken] = useState(false);
  const style = {
    left: `${slot.x + slot.w * IX}%`,
    top: `${slot.y + slot.h * IT}%`,
    width: `${slot.w * WF}%`,
    height: `${slot.h * HF}%`,
  };
  return (
    <motion.button
      onClick={onPick}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.95 }}
      className="absolute z-10 cursor-pointer overflow-hidden rounded-[2px]"
      style={style}
      aria-label={`Open ${item.label}`}
    >
      {!broken && (
        <img
          src={item.src}
          alt={item.label}
          onError={() => setBroken(true)}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      )}
    </motion.button>
  );
}

const PICK_COLORS = ["#f7b5c4", "#a8dec0", "#a9cdef", "#c9b3e6", "#f7c9a0", "#b8e0d2", "#f3b0d4"];

export default function MemoryBoard({ items }) {
  const [picked, setPicked] = useState(null);
  const [origin, setOrigin] = useState(null);

  // Photo click → section music PAUSES (keeps its position) and this photo's
  // own song plays. On close the section song RESUMES from where it paused.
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
      <img src="/memory-board-bg.png" alt="A few memories of us" className="block w-full select-none" draggable={false} />

      {SLOTS.map((slot, i) =>
        items[i] ? <PhotoSlot key={i} slot={slot} item={items[i]} onPick={(e) => pick(i, e)} /> : null
      )}

      <AnimatePresence>
        {picked !== null && (
          <PhotoLightbox
            item={items[picked]}
            color={PICK_COLORS[picked % PICK_COLORS.length]}
            origin={origin}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

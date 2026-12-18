import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PhotoLightbox from "./PhotoLightbox";
import { playSrc, resumeSection } from "../../config/audioManager";

/*
 * EXACT reference UI for "Reasons I love you": the decorated board is the
 * background image (public/reasons-board-bg.png) with the reasons text baked
 * in. The user's photos are slotted over the side polaroid frames.
 * Click a photo → it enlarges out of where you tapped. Missing photos just
 * show the drawn frame.
 *
 * SLOTS = each side frame's photo area, measured from the image (1600×672).
 */
const SLOTS = [
  { x: 4.1, y: 44.9, w: 8.4, h: 20.8 }, // left — top (letter)
  { x: 7.4, y: 68.2, w: 8.2, h: 21.6 }, // left — bottom (hands)
  { x: 12.3, y: 47.8, w: 8.7, h: 23.5 }, // left — candle
  { x: 78.8, y: 30.1, w: 7.6, h: 18.9 }, // right — top
  { x: 80.6, y: 55.8, w: 8.6, h: 22.8 }, // right — hands
  { x: 87.9, y: 38.8, w: 7.0, h: 22.0 }, // right — flowers
  { x: 88.8, y: 58.9, w: 7.9, h: 21.1 }, // right — our song
];

// inset so the photo sits inside the frame (not over the border / bottom lip)
const IX = 0.12, IT = 0.1, WF = 0.76, HF = 0.62;

function PhotoSlot({ slot, item, onPick }) {
  const [broken, setBroken] = useState(false);
  if (!item) return null;

  // Clickable hotspot = the WHOLE frame; photo sits inset inside it.
  const btnStyle = {
    left: `${slot.x}%`,
    top: `${slot.y}%`,
    width: `${slot.w}%`,
    height: `${slot.h}%`,
  };
  const imgStyle = {
    left: `${IX * 100}%`,
    top: `${IT * 100}%`,
    width: `${WF * 100}%`,
    height: `${HF * 100}%`,
  };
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

export default function ReasonsBoard({ items = [] }) {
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
      <img src="/reasons-board-bg.png" alt="Reasons I love you" className="block w-full select-none" draggable={false} />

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

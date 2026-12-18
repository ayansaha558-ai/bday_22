import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import PhotoLightbox from "./PhotoLightbox";
import { playTrack, duck, playSrc, resumeSection } from "../../config/audioManager";

/*
 * EXACT reference UI for "Letter from my heart": the decorated board is the
 * background image (public/letter-board-bg.png). The side white frames hold the
 * user's photos (click → enlarge out of where you tapped + each its own
 * music). The centre envelope opens the real letter: a typewriter types it out
 * while the user's recorded voice (letter.audio) plays. When nothing is open,
 * the section's own background music plays.
 *
 * SLOTS = side frames; ENVELOPE = centre tap-to-open area. Measured from the
 * image (1529×640), as % of the image box.
 */
const SLOTS = [
  { x: 13.7, y: 25.8, w: 6.9, h: 17.2 }, // left — upper
  { x: 3.2, y: 40.3, w: 8.4, h: 19.8 }, // left — top-left
  { x: 13.3, y: 49.5, w: 7.2, h: 16.9 }, // left — middle
  { x: 8.2, y: 69.4, w: 7.0, h: 16.1 }, // left — bottom
  { x: 79.6, y: 29.1, w: 7.1, h: 16.2 }, // right — top
  { x: 86.1, y: 40.0, w: 8.0, h: 18.3 }, // right — upper-right
  { x: 81.1, y: 57.3, w: 7.1, h: 16.2 }, // right — middle
  { x: 89.4, y: 60.2, w: 6.5, h: 15.2 }, // right — lower
];
const ENVELOPE = { x: 37, y: 42, w: 26, h: 37 };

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
        <img src={item.src} alt="" onError={() => setBroken(true)} loading="lazy" decoding="async" className="absolute overflow-hidden rounded-[2px] object-cover" style={imgStyle} />
      )}
    </motion.button>
  );
}

function LetterModal({ letter, onClose }) {
  const sequence = useMemo(() => {
    const seq = [];
    letter.paragraphs.forEach((_, i) => {
      seq.push(letter.paragraphs.slice(0, i + 1).join("\n\n"), 900);
    });
    return seq;
  }, [letter]);

  // Lamba letter: body ko viewport ke andar scroll karao, aur typing ke saath
  // niche follow karao taaki aakhri line kabhi na kate.
  const bodyRef = useRef(null);
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const id = setInterval(() => {
      el.scrollTop = el.scrollHeight;
    }, 200);
    return () => clearInterval(id);
  }, []);

  // Portal to <body>: overlay ko zoom/transform wrapper se bahar rakho.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      initial={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)" }}
      animate={{ backgroundColor: "rgba(0,0,0,0.66)", backdropFilter: "blur(10px)" }}
      exit={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      style={{ cursor: "pointer", WebkitBackdropFilter: "blur(10px)" }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.5, y: 60, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.6, y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 190, damping: 23, mass: 0.9 }}
        className="relative flex max-h-[85vh] w-[86vw] max-w-md flex-col rounded-2xl bg-[#fdf6ec] p-6 shadow-2xl"
        style={{ cursor: "default", willChange: "transform" }}
      >
        <h3 className="mb-4 shrink-0 text-center text-2xl text-[#8a5a86] italic" style={{ fontFamily: "var(--font-letter)" }}>
          {letter.name}
        </h3>
        <div ref={bodyRef} className="min-h-[180px] flex-1 overflow-y-auto pr-1 text-left">
          <TypeAnimation
            sequence={sequence}
            speed={78}
            cursor
            style={{
              whiteSpace: "pre-line",
              fontFamily: "var(--font-letter)",
              fontSize: "1.05rem",
              lineHeight: "1.8",
              color: "#5b4636",
            }}
          />
        </div>
      </motion.div>
      <button onClick={onClose} aria-label="Close" className="absolute top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#6e451e] shadow-lg">✕</button>
    </motion.div>,
    document.body
  );
}

export default function LetterBoard({ items = [], letter }) {
  const [picked, setPicked] = useState(null);
  const [origin, setOrigin] = useState(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const audioRef = useRef(null);

  // Photo click → section music PAUSES (position kept) + photo's own song plays;
  // close → section song RESUMES from exactly where it paused.
  const pick = (i, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setPicked(i);
    playSrc(items[i].music);
  };
  const closePhoto = () => {
    setPicked(null);
    resumeSection();
  };

  const openLetter = () => {
    setLetterOpen(true);
    duck(0.08); // background music niche
    const a = audioRef.current;
    if (a) {
      a.currentTime = 0;
      a.play().catch(() => {});
    }
  };
  const closeLetter = () => {
    setLetterOpen(false);
    const a = audioRef.current;
    if (a) a.pause();
    playTrack("letterbg", { volume: 0.4 });
  };

  return (
    <div className="relative mx-auto w-full" style={{ cursor: "pointer" }}>
      <img src="/letter-board-bg.png" alt="Letter from my heart" className="block w-full select-none" draggable={false} />

      {/* envelope tap-to-open hotspot */}
      <motion.button
        onClick={openLetter}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="absolute z-10 cursor-pointer"
        style={{ left: `${ENVELOPE.x}%`, top: `${ENVELOPE.y}%`, width: `${ENVELOPE.w}%`, height: `${ENVELOPE.h}%` }}
        aria-label="Open the letter"
      />

      {/* side photos */}
      {SLOTS.map((slot, i) => (
        <PhotoSlot key={i} slot={slot} item={items[i]} onPick={(e) => pick(i, e)} />
      ))}

      <AnimatePresence>
        {picked !== null && items[picked] && (
          <PhotoLightbox key="photo" item={items[picked]} color="#c9b3e6" origin={origin} onClose={closePhoto} />
        )}
        {letterOpen && <LetterModal key="letter" letter={letter} onClose={closeLetter} />}
      </AnimatePresence>

      <audio ref={audioRef} src={letter.audio} preload="auto" />
    </div>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CelebrationBursts from "./CelebrationBursts";
import PhotoLightbox from "./PhotoLightbox";
import { useInView } from "../hooks/useInView";
import { useFlow } from "../hooks/useFlow";
import { stopAll, playSrc, resumeSection } from "../../config/audioManager";

/*
 * EXACT reference UI for the final "Happy Birthday" celebration: the decorated
 * board is the background image (public/celebration-board-bg.png). The centre
 * white frame holds the user's big photo (click → enlarge out of where you
 * tapped + its music). The drawn "Replay from the start" button is made real.
 * Crackers burst from both sides while in view. The section's own music plays
 * otherwise.
 *
 * FRAME + REPLAY measured from the image (1529×640), as % of the image box.
 */
const FRAME = { x: 40.7, y: 12.5, w: 18.5, h: 46.7 };
const REPLAY = { x: 43, y: 87, w: 14, h: 9 };
const IX = 0.04, IT = 0.04, WF = 0.92, HF = 0.9;

export default function CelebrationBoard({ data, rootRef }) {
  const [ref, inView] = useInView({ threshold: 0.5, rootRef });
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState(null);
  const [broken, setBroken] = useState(false);
  const { restart } = useFlow();

  // Photo click → section music PAUSES (position kept) + the big photo's own
  // song plays; close → section song RESUMES from exactly where it paused.
  const openPhoto = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setOpen(true);
    playSrc(data.music);
  };
  const closePhoto = () => {
    setOpen(false);
    resumeSection();
  };
  const replay = () => {
    stopAll();
    restart();
  };

  const frameStyle = { left: `${FRAME.x}%`, top: `${FRAME.y}%`, width: `${FRAME.w}%`, height: `${FRAME.h}%` };
  const imgStyle = { left: `${IX * 100}%`, top: `${IT * 100}%`, width: `${WF * 100}%`, height: `${HF * 100}%` };
  const replayStyle = { left: `${REPLAY.x}%`, top: `${REPLAY.y}%`, width: `${REPLAY.w}%`, height: `${REPLAY.h}%` };

  return (
    <div ref={ref} className="relative mx-auto w-full" style={{ cursor: "pointer" }}>
      <CelebrationBursts active={inView} />
      <img src="/celebration-board-bg.png" alt={data.message} className="block w-full select-none" draggable={false} />

      {/* central photo */}
      <motion.button
        onClick={openPhoto}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="absolute z-10 cursor-pointer"
        style={frameStyle}
        aria-label="Open photo"
      >
        {!broken && (
          <img src={data.image} alt="" onError={() => setBroken(true)} loading="lazy" decoding="async" className="absolute overflow-hidden rounded-[2px] object-cover" style={imgStyle} />
        )}
      </motion.button>

      {/* real replay button over the drawn one */}
      <button onClick={replay} aria-label="Replay from the start" className="absolute z-10 cursor-pointer" style={replayStyle} />

      <AnimatePresence>
        {open && (
          <PhotoLightbox
            item={{ src: data.image, caption: data.message }}
            color="#f7b5c4"
            origin={origin}
            onClose={closePhoto}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";

/*
 * Closed envelope. Tap → flap opens, a letter slides up, then onOpen() fires
 * so the parent can reveal the full typewriter letter.
 */
export default function Envelope({ hint = "tap to open 💌", onOpen }) {
  const [opening, setOpening] = useState(false);

  const handle = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onOpen && onOpen(), 900);
  };

  return (
    <button onClick={handle} className="relative flex flex-col items-center" aria-label="Open the letter">
      <div className="relative h-36 w-56">
        {/* letter sliding up */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={opening ? { y: -54, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-x-6 top-2 z-10 h-28 rounded-md bg-white shadow-lg"
        >
          <div className="mx-4 mt-5 space-y-2">
            <div className="h-1.5 w-3/4 rounded bg-[#e9d3b8]" />
            <div className="h-1.5 w-full rounded bg-[#e9d3b8]" />
            <div className="h-1.5 w-2/3 rounded bg-[#e9d3b8]" />
          </div>
        </motion.div>

        {/* envelope body */}
        <div className="absolute inset-0 z-20 overflow-hidden rounded-lg bg-gradient-to-b from-[#f7c9d8] to-[#f0a9c2] shadow-xl">
          <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[72px] border-l-[112px] border-b-transparent border-l-[#f4bcd0]" />
          <div className="absolute right-0 bottom-0 h-0 w-0 border-r-[112px] border-b-[72px] border-b-transparent border-r-[#f4bcd0]" />
        </div>

        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 z-30 origin-top"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: opening ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="mx-auto h-0 w-0 border-t-[72px] border-r-[112px] border-l-[112px] border-t-[#f7c9d8] border-r-transparent border-l-transparent" />
        </motion.div>

        {/* heart seal */}
        {!opening && (
          <span className="absolute top-12 left-1/2 z-40 -translate-x-1/2 text-2xl">💗</span>
        )}
      </div>

      {!opening && <span className="mt-4 text-sm text-white/80">{hint}</span>}
    </button>
  );
}

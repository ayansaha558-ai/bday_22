import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

/*
 * Shared "pick up the photo" lightbox used by every finale board.
 *
 * Stunning, smooth enlarge: the framed photo appears to GROW out of the exact
 * spot that was clicked (origin-aware), the backdrop melts to a soft blur, and
 * the ribbon + caption settle in with a gentle stagger. Escape / click-away /
 * ✕ all close it.
 *
 * Music behaviour is owned by the board (playSrc on open, playTrack on close);
 * this component is purely visual so that logic stays untouched.
 */
export default function PhotoLightbox({ item, color = "#f7b5c4", origin = null, onClose }) {
  const [broken, setBroken] = useState(false);

  // Where the card should spring FROM — the centre of the clicked photo.
  const from = useMemo(() => {
    if (typeof window === "undefined" || !origin) {
      return { x: 0, y: 40, scale: 0.4, opacity: 0 };
    }
    return {
      x: origin.x - window.innerWidth / 2,
      y: origin.y - window.innerHeight / 2,
      scale: 0.16,
      opacity: 0,
    };
  }, [origin]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Portal to <body>: taaki ye overlay kisi transformed/zoom wrapper ke andar
  // na phanse (warna fixed viewport ke bajaye us wrapper ke relative ho jata).
  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      initial={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)" }}
      animate={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(10px)" }}
      exit={{ backgroundColor: "rgba(0,0,0,0)", backdropFilter: "blur(0px)" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClose}
      style={{ cursor: "pointer", WebkitBackdropFilter: "blur(10px)" }}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={from}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        exit={{ ...from, opacity: 0 }}
        transition={{ type: "spring", stiffness: 190, damping: 23, mass: 0.9 }}
        className="relative w-[82vw] max-w-sm rounded-xl p-3 pb-2 shadow-2xl md:max-w-md"
        style={{ background: color, cursor: "default", willChange: "transform" }}
      >
        <motion.span
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-3xl"
          initial={{ y: -12, opacity: 0, scale: 0.6 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, type: "spring", stiffness: 300, damping: 18 }}
        >
          🎀
        </motion.span>

        <div className="rounded-md bg-white p-2">
          <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-md bg-[#f3e6d6]">
            {broken ? (
              <span className="px-2 text-center text-sm text-[#b98a52]">{item.src}</span>
            ) : (
              <img
                src={item.src}
                alt={item.label || item.caption || ""}
                onError={() => setBroken(true)}
                className="h-full w-full object-cover"
                draggable={false}
              />
            )}
          </div>

          {item.label && (
            <motion.p
              className="pt-2 text-center text-lg font-bold text-[#6e451e]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {item.label}
            </motion.p>
          )}
          {item.caption && (
            <motion.p
              className={`pb-1 text-center ${item.label ? "text-sm text-[#9a7350]" : "py-1 text-base font-semibold text-[#6e451e]"}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: item.label ? 0.26 : 0.2 }}
            >
              {item.caption}
            </motion.p>
          )}
        </div>
      </motion.div>

      <motion.button
        onClick={onClose}
        aria-label="Close"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#6e451e] shadow-lg"
      >
        ✕
      </motion.button>
    </motion.div>,
    document.body
  );
}

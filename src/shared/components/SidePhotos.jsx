import { useState } from "react";
import { motion } from "framer-motion";

/*
 * 3 sweet decorative photos placed around a section (left-top, left-bottom,
 * right). Small tilted polaroids with a bow. Responsive: tiny near the edges
 * on mobile, bigger with more breathing room on desktop. Sits behind the
 * centred content so text stays readable.
 */

const SPOTS = [
  { className: "top-6 left-1 md:left-6", rotate: -8, delay: 0 },
  { className: "bottom-10 left-2 md:left-10", rotate: 7, delay: 0.1 },
  { className: "top-1/3 right-1 md:right-8", rotate: 9, delay: 0.2 },
];

function DecoFrame({ src, spot }) {
  const [broken, setBroken] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, rotate: spot.rotate * 2 }}
      whileInView={{ opacity: 1, scale: 1, rotate: spot.rotate }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: spot.delay }}
      className={`pointer-events-none absolute z-0 w-20 md:w-36 rounded-md bg-white p-1.5 pb-3 shadow-xl ${spot.className}`}
    >
      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs md:text-base">🎀</span>
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-sm bg-[#f3e6d6]">
        {broken ? (
          <span className="px-1 text-center text-[8px] text-[#b98a52]">{src.split("/").pop()}</span>
        ) : (
          <img src={src} alt="" onError={() => setBroken(true)} className="h-full w-full object-cover" />
        )}
      </div>
    </motion.div>
  );
}

export default function SidePhotos({ photos = [] }) {
  return (
    <>
      {photos.slice(0, 3).map((src, i) => (
        <DecoFrame key={i} src={src} spot={SPOTS[i]} />
      ))}
    </>
  );
}

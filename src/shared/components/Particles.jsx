import { motion } from "framer-motion";

// Floating glyphs (hearts / sparkles / stars) drifting upward.
export default function Particles({ glyph = "✦", count = 18, className = "text-white/30" }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const dur = 4 + Math.random() * 5;
        const delay = Math.random() * 5;
        const scale = 0.6 + Math.random() * 1.1;
        return (
          <motion.span
            key={i}
            className={`absolute ${className}`}
            style={{ left: `${left}%`, top: `${top}%`, fontSize: `${scale}rem` }}
            animate={{ opacity: [0, 1, 0], y: [0, -40, -80], rotate: [0, 25, -25, 0] }}
            transition={{ duration: dur, repeat: Infinity, delay, ease: "easeInOut" }}
          >
            {glyph}
          </motion.span>
        );
      })}
    </div>
  );
}

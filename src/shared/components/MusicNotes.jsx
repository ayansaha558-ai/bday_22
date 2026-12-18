import { motion } from "framer-motion";

const NOTES = ["♪", "♫", "♩", "♬"];

export default function MusicNotes({ count = 6 }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = 10 + Math.random() * 80;
        const delay = Math.random() * 3;
        const dur = 3 + Math.random() * 2.5;
        return (
          <motion.span
            key={i}
            className="absolute text-2xl text-white/70"
            style={{ left: `${left}%`, bottom: "35%" }}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: -220, x: [0, 20, -20, 0] }}
            transition={{ duration: dur, repeat: Infinity, delay, ease: "easeOut" }}
          >
            {NOTES[i % NOTES.length]}
          </motion.span>
        );
      })}
    </div>
  );
}

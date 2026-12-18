import { motion } from "framer-motion";

const COLORS = ["#ff8fb1", "#ffd36e", "#8ee6d0", "#b39ddb", "#ff9e7d"];

export default function Balloons({ count = 7 }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const left = (i / count) * 100 + Math.random() * 6;
        const color = COLORS[i % COLORS.length];
        const delay = Math.random() * 6;
        const dur = 9 + Math.random() * 6;
        const size = 34 + Math.random() * 22;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${left}%`, bottom: `-${size * 2}px` }}
            initial={{ y: 0 }}
            animate={{ y: -900, x: [0, 18, -18, 0] }}
            transition={{ duration: dur, repeat: Infinity, delay, ease: "linear" }}
          >
            <div
              style={{ width: size, height: size * 1.25, background: color }}
              className="rounded-full opacity-80 shadow-lg"
            />
            <div
              style={{ borderTopColor: color }}
              className="mx-auto h-0 w-0 border-x-[5px] border-t-[8px] border-x-transparent opacity-80"
            />
            <div className="mx-auto h-8 w-px bg-white/30" />
          </motion.div>
        );
      })}
    </div>
  );
}

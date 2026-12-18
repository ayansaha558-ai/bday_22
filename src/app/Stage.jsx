import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const variants = {
  enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? "-80%" : "80%", opacity: 0 }),
};

export default function Stage({ pages }) {
  const [[index, dir], setState] = useState([0, 0]);
  const total = pages.length;

  const go = (to, d) => {
    if (to < 0 || to >= total) return;
    setState([to, d]);
  };
  const nav = {
    next: () => go(index + 1, 1),
    back: () => go(index - 1, -1),
    goTo: (i) => go(i, i > index ? 1 : -1),
    restart: () => go(0, -1),
    index,
    total,
  };

  const page = pages[index];
  const showNav = !page.hideNav;

  return (
    <div className="fixed inset-0 overflow-hidden">
      <AnimatePresence custom={dir} mode="popLayout" initial={false}>
        <motion.div
          key={index}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="absolute inset-0"
          drag={showNav ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={(e, info) => {
            if (info.offset.x < -90) nav.next();
            else if (info.offset.x > 90) nav.back();
          }}
        >
          {page.render(nav)}
        </motion.div>
      </AnimatePresence>

      {/* Back */}
      {showNav && index > 1 && (
        <button
          onClick={nav.back}
          className="absolute top-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white/80 backdrop-blur active:scale-90"
          aria-label="Back"
        >
          ‹
        </button>
      )}

      {/* Progress dots */}
      {showNav && (
        <div className="absolute top-6 left-1/2 z-40 flex -translate-x-1/2 gap-1.5">
          {pages.slice(1).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i + 1 === index ? "w-5 bg-white" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      )}

      {/* Next */}
      {showNav && index < total - 1 && (
        <motion.button
          onClick={nav.next}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-7 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-medium text-white/85 backdrop-blur active:scale-95"
        >
          next ›
        </motion.button>
      )}
    </div>
  );
}

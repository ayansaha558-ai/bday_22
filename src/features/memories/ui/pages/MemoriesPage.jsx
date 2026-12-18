import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import { memories } from "../../../../app/constants/content";

function Photo({ src, caption }) {
  const [broken, setBroken] = useState(false);
  return (
    <div className="w-72 rounded-lg bg-white p-3 pb-4 shadow-2xl">
      <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-sm bg-[#f3e6d6]">
        {broken ? (
          <div className="flex flex-col items-center text-[#b98a52]">
            <Potato expression="smitten" float={false} size={130} />
            <span className="mt-1 text-xs">add /photos/{src.split("/").pop()}</span>
          </div>
        ) : (
          <img src={src} alt={caption} onError={() => setBroken(true)} className="h-full w-full object-cover" />
        )}
      </div>
      <p className="mt-3 text-center text-sm font-medium text-[#6e451e]">{caption}</p>
    </div>
  );
}

export default function MemoriesPage() {
  const [i, setI] = useState(0);
  const prev = () => setI((v) => (v - 1 + memories.length) % memories.length);
  const next = () => setI((v) => (v + 1) % memories.length);

  return (
    <PageLayout bg="linear-gradient(160deg,#0f2027,#203a43,#2c5364)">
      <h2 className="mb-6 text-3xl font-bold text-white drop-shadow">A few of my favourite us</h2>

      <div className="flex items-center gap-3">
        <button onClick={prev} aria-label="Previous" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white active:scale-90">‹</button>

        <div className="flex min-h-[340px] items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40, rotate: 4 }}
              animate={{ opacity: 1, x: 0, rotate: i % 2 ? 2 : -2 }}
              exit={{ opacity: 0, x: -40, rotate: -4 }}
              transition={{ duration: 0.35 }}
            >
              <Photo src={memories[i].src} caption={memories[i].caption} />
            </motion.div>
          </AnimatePresence>
        </div>

        <button onClick={next} aria-label="Next photo" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl text-white active:scale-90">›</button>
      </div>

      <p className="mt-4 text-sm text-white/60">{i + 1} / {memories.length}</p>
    </PageLayout>
  );
}

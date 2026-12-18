import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import SpeechBubble from "../../../../shared/components/SpeechBubble";
import { playTrack } from "../../../../config/audioManager";
import { cake } from "../../../../app/constants/content";

const CANDLES = [0, 1, 2, 3, 4];

export default function CakePage() {
  const [lit, setLit] = useState(CANDLES.map(() => true));
  const allOut = lit.every((l) => !l);

  useEffect(() => {
    // cake.mp3 — cake ka apna alag gana. Candles bujhne pe "wish" pe switch.
    playTrack("cake", { volume: 0.55 });
  }, []);

  useEffect(() => {
    if (allOut) {
      // saare candles bujhte hi: celebration music + confetti
      playTrack("wish", { volume: 0.6 });
      confetti({ particleCount: 160, spread: 100, origin: { y: 0.5 }, colors: ["#ff8fb1", "#ffd36e", "#8ee6d0", "#fff"] });
    }
  }, [allOut]);

  const blow = (i) =>
    setLit((arr) => arr.map((v, idx) => (idx === i ? false : v)));

  return (
    <PageLayout bg="linear-gradient(160deg,#3a1c71,#d76d77,#ffaf7b)" showNext={allOut}>
      <h2 className="mb-1 text-3xl font-bold text-white drop-shadow">{cake.title}</h2>
      <p className="mb-16 text-sm text-white/75">{allOut ? "" : cake.hint}</p>

      <div className="relative mb-4">
        {/* candles */}
        <div className="absolute -top-10 left-1/2 flex -translate-x-1/2 gap-3">
          {CANDLES.map((i) => (
            <button key={i} onClick={() => blow(i)} className="flex flex-col items-center" aria-label="Blow out candle">
              <AnimatePresence>
                {lit[i] && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.25, 1], y: [0, -2, 0] }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.5, repeat: lit[i] ? Infinity : 0 }}
                    className="h-4 w-3 rounded-full"
                    style={{ background: "radial-gradient(circle at 50% 35%, #fff6b0, #ff9d2f 70%)" }}
                  />
                )}
              </AnimatePresence>
              <div className="mt-0.5 h-8 w-2 rounded-sm bg-gradient-to-b from-[#ffe0ec] to-[#ff8fb1]" />
            </button>
          ))}
        </div>

        {/* cake */}
        <div className="mt-2 flex flex-col items-center">
          <div className="h-10 w-48 rounded-t-xl bg-gradient-to-b from-[#fff0f5] to-[#ffd1e3] shadow-inner" />
          <div className="h-14 w-56 rounded-b-xl bg-gradient-to-b from-[#9b5de5] to-[#6a3fb5]" />
        </div>
      </div>

      <div className="mt-2 h-16">
        <AnimatePresence>
          {allOut ? (
            <SpeechBubble>{cake.done}</SpeechBubble>
          ) : (
            <Potato expression="greeting" action="jump" size={130} />
          )}
        </AnimatePresence>
      </div>
    </PageLayout>
  );
}

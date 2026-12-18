import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Potato from "../../../../shared/components/Potato";
import Particles from "../../../../shared/components/Particles";
import { useFlow } from "../../../../shared/hooks/useFlow";
import { loadTracks, playTrack } from "../../../../config/audioManager";
import { cover, music } from "../../../../app/constants/content";

export default function CoverPage() {
  const { goNext } = useFlow();
  const [step, setStep] = useState(0);
  const ready = step >= cover.loadingSteps.length - 1;

  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setStep((s) => s + 1), 850);
    return () => clearTimeout(t);
  }, [step, ready]);

  const begin = () => {
    loadTracks(music); // unlock + preload on first user gesture
    playTrack("fun", { volume: 0.5 });
    goNext();
  };

  return (
    <div className="relative flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#1a1025] px-6 text-center">
      <Particles glyph="✦" count={16} className="text-white/25" />
      <Potato expression="greeting" action={ready ? "wave" : "none"} float size={210} />

      <div className="mt-8 h-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-sm tracking-wide text-white/70"
          >
            {cover.loadingSteps[step]}
          </motion.p>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {ready && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileTap={{ scale: 0.94 }}
            onClick={begin}
            className="mt-8 rounded-full bg-gradient-to-r from-[#ff8fb1] to-[#ffd36e] px-9 py-3.5 text-lg font-semibold text-[#6e451e] shadow-xl"
          >
            {cover.button} 🥔
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

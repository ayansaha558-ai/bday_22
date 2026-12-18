import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import MusicNotes from "../../../../shared/components/MusicNotes";
import { playTrack } from "../../../../config/audioManager";
import { wishes } from "../../../../app/constants/content";

export default function WishesPage() {
  const [line, setLine] = useState(0);

  useEffect(() => {
    // Page khulte hi birthday.mp3 (ek baar play, loop nahi).
    playTrack("birthday", { volume: 0.55 });
    const t = setInterval(
      () => setLine((l) => (l + 1) % wishes.songLines.length),
      2200
    );
    return () => clearInterval(t);
  }, []);

  return (
    <PageLayout
      bg="linear-gradient(160deg,#153b5b,#1d6e8c,#2bb6a3)"
      effects={<MusicNotes count={8} />}
    >
      <Potato expression="smitten" action="sing" size={220} />
      <div className="mt-8 h-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            className="text-2xl font-semibold text-white drop-shadow"
          >
            {wishes.songLines[line]}
          </motion.p>
        </AnimatePresence>
      </div>
      <p className="mt-6 max-w-xs text-base text-white/85">{wishes.note}</p>
    </PageLayout>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import SpeechBubble from "../../../../shared/components/SpeechBubble";
import { playTrack } from "../../../../config/audioManager";
import { pickupLines } from "../../../../app/constants/content";

export default function PickupPage() {
  const [index, setIndex] = useState(0);
  const [tapped, setTapped] = useState(false);

  const nextLine = () => {
    playTrack("fun", { volume: 0.5 });
    setTapped(true);
    let next = index;
    while (pickupLines.length > 1 && next === index) {
      next = Math.floor(Math.random() * pickupLines.length);
    }
    setIndex(next);
  };

  return (
    <PageLayout bg="linear-gradient(160deg,#b24592,#f15f79,#ffb36b)">
      <h2 className="mb-2 text-3xl font-bold text-white drop-shadow">
        Pickup line generator
      </h2>
      <p className="mb-6 text-sm text-white/70">tap the potato 🥔</p>

      <div className="flex min-h-[70px] items-center">
        <AnimatePresence mode="wait">
          {tapped && (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <SpeechBubble>{pickupLines[index]}</SpeechBubble>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.button onClick={nextLine} whileTap={{ scale: 0.85, rotate: -5 }} className="mt-4" aria-label="Get a pickup line">
        <Potato expression="flirty" action="dance" size={210} />
      </motion.button>
    </PageLayout>
  );
}

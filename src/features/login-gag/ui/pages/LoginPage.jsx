import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import SpeechBubble from "../../../../shared/components/SpeechBubble";
import { playTrack } from "../../../../config/audioManager";
import { loginGag } from "../../../../app/constants/content";

export default function LoginPage() {
  const [value, setValue] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  // Password dene se PEHLE: "lock" ka alag gana (loop).
  useEffect(() => {
    playTrack("lock", { volume: 0.5 });
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (value.trim().length === 0) return; // koi bhi password chalega
    // Password dene ke BAAD: pehle wala "unlock" gana.
    playTrack("unlock", { volume: 0.5 });
    setUnlocked(true);
  };

  return (
    <PageLayout bg="linear-gradient(160deg,#241733,#3a2a4d)" showNext={unlocked}>
      <Potato expression={unlocked ? "flirty" : "greeting"} action={unlocked ? "dance" : "none"} float size={180} />

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.form
            key="form"
            exit={{ opacity: 0, y: -10 }}
            onSubmit={submit}
            className="mt-8 flex w-full max-w-xs flex-col items-center gap-3"
          >
            <label className="text-center text-base text-white/85">{loginGag.prompt}</label>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={loginGag.placeholder}
              className="w-full rounded-full bg-white/10 px-5 py-3 text-center text-white placeholder-white/40 outline-none ring-2 ring-white/10 focus:ring-[#ff8fb1]"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#ff8fb1] to-[#ffd36e] px-7 py-2.5 font-semibold text-[#6e451e] shadow-lg active:scale-95"
            >
              Unlock
            </button>
          </motion.form>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8">
            <SpeechBubble>{loginGag.success}</SpeechBubble>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}

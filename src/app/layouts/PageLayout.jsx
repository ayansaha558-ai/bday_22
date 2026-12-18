import { motion } from "framer-motion";
import { useFlow } from "../../shared/hooks/useFlow";
import ProgressDots from "../../shared/components/ProgressDots";

/*
 * Full-screen page frame (no scrolling). Animated gradient background,
 * optional floating effects, Back / Next controls and progress dots.
 */
export default function PageLayout({
  children,
  bg = "linear-gradient(160deg,#1a1025,#241733)",
  effects = null,
  showBack = true,
  showNext = true,
  nextLabel = "Next",
  onNext,
}) {
  const { goNext, goBack, isFirst } = useFlow();

  return (
    <div className="relative h-[100svh] w-full overflow-hidden">
      {/* animated background */}
      <motion.div
        className="absolute inset-0"
        style={{ background: bg, backgroundSize: "200% 200%" }}
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* floating effects (balloons, particles…) */}
      {effects}

      {/* content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        {children}
      </div>

      {/* top-left back */}
      {showBack && !isFirst && (
        <button
          onClick={goBack}
          aria-label="Back"
          className="absolute top-5 left-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 backdrop-blur transition hover:bg-white/20 active:scale-90"
        >
          ‹
        </button>
      )}

      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-4">
        <ProgressDots />
        {showNext && (
          <motion.button
            onClick={onNext || goNext}
            whileTap={{ scale: 0.93 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-full bg-white/95 px-8 py-3 text-base font-semibold text-[#6e451e] shadow-xl"
          >
            {nextLabel} →
          </motion.button>
        )}
      </div>
    </div>
  );
}

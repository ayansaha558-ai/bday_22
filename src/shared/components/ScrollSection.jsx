import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { playTrack } from "../../config/audioManager";

/*
 * One full-height slice of the continuous finale.
 *
 * It no longer paints its own background — the whole finale shares ONE flowing
 * gradient (see FinalePage), so sections melt together instead of snapping
 * between coloured blocks. When a slice scrolls into view it crossfades to its
 * own music track, and the board eases up with a soft, jank-free reveal
 * (transform + opacity only).
 *
 * MOBILE-ONLY: har board ek landscape image hai (text + frames image me baked
 * hain). Chhoti screen par poori width pe fit karne se wo patli patti ban jata
 * hai aur photos/text bahut chhote lagte hain. Isliye mobile par board ko bada
 * (zoom) kar ke ek horizontally-scrollable wrapper me rakha gaya hai — user
 * side me swipe karke kinare ki photos tak pahunch sakta hai, aur page ke bahar
 * koi overflow nahi hota (scroll wrapper ke ANDAR hi rehta hai).
 * `md:` breakpoint par sab reset ho jata hai → DESKTOP bilkul pehle jaisa.
 */

export default function ScrollSection({
  track,
  rootRef,
  children,
  wide = false,
  volume = 0.4,
}) {
  // Sirf wahi section active jo viewport ke center-band me ho — isse ek time
  // par SIRF ek section ka music bajta hai (chhote full-width boards ke saath
  // pehle kai sections ek saath trigger ho jate the).
  const [ref, inView] = useInView({ threshold: 0, rootMargin: "-45% 0px -45% 0px", rootRef });

  // Mobile zoom wrapper: mount par horizontally center kar do (taaki board ka
  // beech wala hissa pehle dikhe, dono taraf swipe kiya ja sake).
  const scrollerRef = useRef(null);
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = () => {
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, []);

  useEffect(() => {
    // Finale me lamba crossfade = smooth "one sky" feel (intro pages snappy hain).
    if (inView && track) playTrack(track, { volume, fade: 1200 });
  }, [inView, track, volume]);

  return (
    <section
      ref={ref}
      className="relative flex w-full flex-col items-center justify-center overflow-hidden px-0 py-3 md:py-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.985 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.45, y: 24, scale: 0.99 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-none flex-col items-center"
        style={{ willChange: "transform, opacity" }}
      >
        {/* MOBILE: zoomed + horizontally scrollable.  DESKTOP (md:): untouched. */}
        <div ref={scrollerRef} className="board-scroller">
          <div className="board-zoom">{children}</div>
        </div>
      </motion.div>
    </section>
  );
}

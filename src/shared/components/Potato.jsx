import { motion } from "framer-motion";

/*
 * Reusable potato character.
 * props:
 *   expression: "greeting" | "flirty" | "smitten" | "shy" | "soft" | "teary"
 *   action: "none" | "wave" | "sing" | "dance" | "jump"
 *   float:  boolean  -> gentle idle bob (ignored if action set)
 *   size:   number   -> rendered width in px
 */

const BODY = (
  <>
    <path
      d="M-55 2 C-60 -22 -42 -40 -16 -38 C0 -41 14 -36 28 -39 C52 -43 68 -26 64 -4 C74 6 68 28 46 38 C32 45 10 44 -8 44 C-30 45 -46 38 -52 24 C-60 12 -60 8 -55 2 Z"
      fill="#C6894B"
      stroke="#6E451E"
      strokeWidth="2.5"
    />
    <path
      d="M-52 24 C-46 38 -30 45 -8 44 C10 44 32 45 46 38 C58 31 64 20 66 10 C56 30 34 40 6 40 C-24 40 -44 34 -52 24 Z"
      fill="#A66C32"
    />
    <path
      d="M-40 -28 C-22 -40 8 -42 26 -36 C6 -37 -18 -32 -32 -20 C-37 -16 -41 -20 -40 -28 Z"
      fill="#D9A869"
    />
    <ellipse cx="18" cy="-26" rx="4" ry="3" fill="#8A5626" />
    <ellipse cx="-34" cy="6" rx="4" ry="3" fill="#8A5626" />
    <ellipse cx="40" cy="-6" rx="3.5" ry="2.5" fill="#8A5626" />
  </>
);

function Eyes({ expression }) {
  if (expression === "flirty")
    return (
      <>
        <path d="M-22 -6 C-18 -1 -12 -1 -10 -6" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="16" cy="-7" rx="3.5" ry="4.5" fill="#6E451E" />
      </>
    );
  if (expression === "smitten")
    return (
      <>
        <path d="M-16 -3 C-21 -10 -28 -7 -28 -11 C-28 -15 -22 -16 -16 -10 C-10 -16 -4 -15 -4 -11 C-4 -7 -11 -10 -16 -3 Z" fill="#D9527E" />
        <path d="M16 -3 C11 -10 4 -7 4 -11 C4 -15 10 -16 16 -10 C22 -16 28 -15 28 -11 C28 -7 21 -10 16 -3 Z" fill="#D9527E" />
      </>
    );
  if (expression === "shy")
    return (
      <>
        <path d="M-21 -4 C-17 -9 -11 -9 -8 -4" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />
        <path d="M8 -4 C11 -9 17 -9 21 -4" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  // greeting / soft / teary -> dots
  return (
    <>
      <ellipse cx="-16" cy="-6" rx="3.5" ry="4.5" fill="#6E451E" />
      <ellipse cx="16" cy="-6" rx="3.5" ry="4.5" fill="#6E451E" />
    </>
  );
}

function Cheeks({ expression }) {
  const map = {
    flirty: { rx: 12, ry: 7, o: 0.75 },
    shy: { rx: 13, ry: 8, o: 0.85 },
    soft: { rx: 9, ry: 5, o: 0.4 },
  };
  const c = map[expression] || { rx: 10, ry: 6, o: 0.6 };
  return (
    <>
      <ellipse cx="-27" cy="9" rx={c.rx} ry={c.ry} fill="#E89B9B" opacity={c.o} />
      <ellipse cx="28" cy="9" rx={c.rx} ry={c.ry} fill="#E89B9B" opacity={c.o} />
    </>
  );
}

function Mouth({ expression, singing }) {
  if (singing) {
    return (
      <motion.ellipse
        cx="2"
        cy="13"
        rx="8"
        ry="6"
        fill="#6E451E"
        style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
        animate={{ scaleY: [0.65, 1.5, 0.65], scaleX: [1, 0.85, 1] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }
  if (expression === "flirty")
    return <path d="M-8 12 C3 18 13 13 16 7" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />;
  if (expression === "shy")
    return <path d="M-4 14 C0 17 4 17 5 14" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />;
  if (expression === "soft")
    return <path d="M-10 12 C-2 17 8 17 12 12" fill="none" stroke="#6E451E" strokeWidth="2.5" strokeLinecap="round" />;
  if (expression === "teary")
    return <path d="M-11 13 C-6 17 -2 11 2 14 C6 17 10 12 13 14" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />;
  return <path d="M-12 10 C-2 22 10 22 15 10" fill="none" stroke="#6E451E" strokeWidth="3" strokeLinecap="round" />;
}

export default function Potato({
  expression = "greeting",
  action = "none",
  float = true,
  size = 220,
}) {
  const waving = action === "wave";
  const singing = action === "sing";

  let anim = {};
  let trans = {};
  if (action === "dance") {
    anim = { rotate: [-6, 6, -6], y: [0, -10, 0] };
    trans = { duration: 0.7, repeat: Infinity, ease: "easeInOut" };
  } else if (action === "jump") {
    anim = { y: [0, -34, 0] };
    trans = { duration: 0.8, repeat: Infinity, ease: "easeOut" };
  } else if (float) {
    anim = { y: [0, -7, 0] };
    trans = { duration: 2.6, repeat: Infinity, ease: "easeInOut" };
  }

  const teary = expression === "teary";

  return (
    <motion.svg
      width={size}
      viewBox="0 0 240 210"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Potato ${action !== "none" ? action : expression}`}
      animate={anim}
      transition={trans}
      style={{ overflow: "visible", transformBox: "fill-box", transformOrigin: "50% 80%" }}
    >
      <g transform="translate(120,96)">
        <motion.ellipse
          cx="0"
          cy="92"
          rx="66"
          ry="11"
          fill="#00000026"
          style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
          animate={float && action === "none" ? { scaleX: [1, 0.88, 1], opacity: [0.18, 0.12, 0.18] } : {}}
          transition={float && action === "none" ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" } : {}}
        />

        {/* legs + feet */}
        <path d="M-20 44 L-22 74" stroke="#6E451E" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M20 44 L22 74" stroke="#6E451E" strokeWidth="9" strokeLinecap="round" fill="none" />
        <ellipse cx="-28" cy="80" rx="16" ry="9" fill="#8A5626" stroke="#6E451E" strokeWidth="2.5" />
        <ellipse cx="30" cy="80" rx="16" ry="9" fill="#8A5626" stroke="#6E451E" strokeWidth="2.5" />

        {/* left arm */}
        <path d="M-54 14 C-72 22 -80 34 -78 46" stroke="#6E451E" strokeWidth="7" strokeLinecap="round" fill="none" />

        {/* right arm (waves) */}
        <motion.path
          d="M62 2 C80 -12 86 -28 80 -40"
          stroke="#6E451E"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
          animate={waving ? { rotate: [0, 18, -6, 18, 0] } : {}}
          transition={waving ? { duration: 1.6, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut" } : {}}
        />

        {BODY}

        <Cheeks expression={expression} />
        <Eyes expression={expression} />
        <Mouth expression={expression} singing={singing} />

        {/* tears */}
        {teary && (
          <>
            <path d="M-18 0 C-23 9 -13 13 -13 5 C-13 2 -16 0 -18 0 Z" fill="#6FA8DC" />
            <path d="M14 0 C9 9 19 13 19 5 C19 2 16 0 14 0 Z" fill="#6FA8DC" />
          </>
        )}
      </g>
    </motion.svg>
  );
}

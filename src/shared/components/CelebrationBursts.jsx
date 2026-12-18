import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

/*
 * Fires cracker/confetti bursts from the LEFT and RIGHT edges repeatedly
 * while `active` is true. Use alongside <Balloons /> for the big finale.
 */
export default function CelebrationBursts({ active = true }) {
  const timer = useRef(null);

  useEffect(() => {
    if (!active) return;
    const colors = ["#ff8fb1", "#ffd36e", "#8ee6d0", "#c9b3e6", "#ffffff"];

    const fire = () => {
      confetti({ particleCount: 55, angle: 60, spread: 70, origin: { x: 0, y: 0.65 }, colors, startVelocity: 55 });
      confetti({ particleCount: 55, angle: 120, spread: 70, origin: { x: 1, y: 0.65 }, colors, startVelocity: 55 });
    };

    fire();
    timer.current = setInterval(fire, 1400);
    return () => clearInterval(timer.current);
  }, [active]);

  return null;
}

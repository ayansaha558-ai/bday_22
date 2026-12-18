import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import PageLayout from "../../../../app/layouts/PageLayout";
import Potato from "../../../../shared/components/Potato";
import Balloons from "../../../../shared/components/Balloons";
import { playTrack } from "../../../../config/audioManager";
import { greeting } from "../../../../app/constants/content";

export default function GreetingPage() {
  const fired = useRef(false);

  // Page khulte hi apna song (fun) — direct land pe bhi bajega.
  useEffect(() => {
    playTrack("fun", { volume: 0.5 });
  }, []);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const burst = (x) =>
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { x, y: 0.55 },
        colors: ["#ff8fb1", "#ffd36e", "#8ee6d0", "#ffffff"],
      });
    burst(0.25);
    setTimeout(() => burst(0.75), 180);
    setTimeout(() => burst(0.5), 360);
  }, []);

  return (
    <PageLayout
      bg="linear-gradient(160deg,#5b2a86,#c3407a,#ff8fb1)"
      effects={<Balloons count={8} />}
    >
      <Potato expression="greeting" action="wave" size={240} />
      <h1 className="mt-6 text-5xl leading-tight font-bold text-white drop-shadow-lg">
        {greeting.headline}
      </h1>
      <p className="mt-5 max-w-xs text-lg text-white/90 italic">
        “{greeting.flirtyLine}”
      </p>
    </PageLayout>
  );
}

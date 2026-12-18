import { useFlow } from "../hooks/useFlow";

export default function ProgressDots() {
  const { index, total, goTo } = useFlow();
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => goTo(i)}
          aria-label={`Go to page ${i + 1}`}
          className={`h-2 rounded-full transition-all ${
            i === index ? "w-6 bg-white" : "w-2 bg-white/35 hover:bg-white/60"
          }`}
        />
      ))}
    </div>
  );
}

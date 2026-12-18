// Full-viewport page. No scrolling — content is centred and clipped.
export default function PageShell({ children, bg = "transparent", className = "" }) {
  return (
    <div
      className={`absolute inset-0 flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center ${className}`}
      style={{ background: bg }}
    >
      {children}
    </div>
  );
}

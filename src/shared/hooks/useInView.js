import { useEffect, useRef, useState } from "react";

// Flag + ref for when an element scrolls into view.
// Pass rootRef (a ref to the scroll container) when not scrolling the window.
export function useInView({ threshold = 0.55, rootMargin = "0px", rootRef = null } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold, rootMargin, root: rootRef ? rootRef.current : null }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold, rootMargin]);

  return [ref, inView];
}

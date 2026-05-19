import { useEffect, useState } from "react";
import { NAV_SPY_IDS, getSpyThresholdPx } from "../lib/navConstants";

/**
 * Highlights the last nav section whose top edge has crossed the threshold (rAF-throttled).
 */
export function useScrollSpy() {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const threshold = getSpyThresholdPx();
      let current: string | null = null;
      for (const id of NAV_SPY_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) current = id;
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return activeId;
}

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useScrollProgress } from "../hooks/useScrollProgress";

const sections = [
  { id: "intro", label: "Intro" },
  { id: "timeline", label: "Timeline" },
  { id: "research", label: "Research" },
  { id: "refinement", label: "Refinement" },
  { id: "delivery", label: "Delivery" },
  { id: "process", label: "Process" },
  { id: "faqs", label: "FAQs" },
] as const;

export function Nav({ activeSection }: { activeSection: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();
  const reduce = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    const tick = () => setScrolled(window.scrollY > 28);
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      id="site-nav"
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 motion-reduce:transition-none ${
        scrolled
          ? "border-b border-ink/8 bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--nav-h)] max-w-[100rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <motion.a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5"
          initial={{ opacity: 0, y: reduce ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          data-cursor-label="Top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[12px] font-display font-medium text-canvas transition-transform duration-300 group-hover:rotate-[12deg]">
            Y
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-medium tracking-tight text-ink">
              Yash Dudhpachare
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted">
              WorkCenter · 2026
            </span>
          </span>
        </motion.a>

        <motion.nav
          aria-label="Page sections"
          className="hidden items-center gap-1 md:flex"
          initial={{ opacity: 0, y: reduce ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {sections.map((s) => {
            const active = activeSection === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={active ? "location" : undefined}
                className="group relative rounded-full px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              >
                <span className="relative z-10">
                  <span
                    className={
                      active ? "text-ink" : "text-muted group-hover:text-ink"
                    }
                  >
                    {s.label}
                  </span>
                </span>
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-ink/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </a>
            );
          })}
        </motion.nav>

        <motion.div
          className="flex shrink-0 items-center gap-3"
          initial={{ opacity: 0, y: reduce ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />
      </div>

      <div
        className="relative h-px w-full overflow-hidden bg-ink/8"
        aria-hidden
      >
        <div
          className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
          style={{ transform: `scaleX(${progress})`, transition: "transform 80ms linear" }}
        />
      </div>
    </header>
  );
}

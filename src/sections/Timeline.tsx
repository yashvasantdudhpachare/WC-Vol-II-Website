import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Dot } from "lucide-react";
import { Reveal, RevealWords } from "../components/Reveal";

type Week = {
  num: string;
  range: string;
  phase: 1 | 2 | 3 | 4 | 5;
  phaseLabel: string;
  title: string;
  items: string[];
};

const weeks: Week[] = [
  {
    num: "W01",
    range: "Dec 29 — Jan 2",
    phase: 1,
    phaseLabel: "Kickoff",
    title: "Reconnect & plan.",
    items: ["Vol. II kickoff", "Reset with Neil & Olivia", "Plan the quarter"],
  },
  {
    num: "W02",
    range: "Jan 5 — 9",
    phase: 1,
    phaseLabel: "Listen",
    title: "Onboarding sync.",
    items: [
      "Analyse Neil's feedback on WorkCenter",
      "Presentation to Neil",
      "Presentation to Victor",
    ],
  },
  {
    num: "W03",
    range: "Jan 12 — 16",
    phase: 1,
    phaseLabel: "Listen",
    title: "Stakeholder loop.",
    items: [
      "Working on WorkCenter",
      "Sync with Olivia",
      "Presentation to Neil & Victor",
    ],
  },
  {
    num: "W04",
    range: "Jan 19 — 23",
    phase: 2,
    phaseLabel: "Research",
    title: "PRD & personas.",
    items: [
      "Read through the PRD",
      "CMS persona research",
      "MEP personas",
      "Construction finance",
    ],
  },
  {
    num: "W05",
    range: "Jan 26 — 30",
    phase: 2,
    phaseLabel: "Research",
    title: "Information architecture.",
    items: [
      "WorkCenter IA module",
      "Connect with WorkCenter team",
      "Finance deep-dive",
    ],
  },
  {
    num: "W06",
    range: "Feb 2 — 6",
    phase: 2,
    phaseLabel: "Map",
    title: "JTBD matrix.",
    items: [
      "Working on JTBD",
      "Identify widgets per persona",
      "Interaction patterns for widgets",
    ],
  },
  {
    num: "W07",
    range: "Feb 9 — 13",
    phase: 2,
    phaseLabel: "Map",
    title: "Widget system locked.",
    items: [
      "Widgets per persona ✓",
      "Interaction patterns ✓",
      "Sync with WorkCenter team",
    ],
  },
  {
    num: "W08",
    range: "Feb 16 — 20",
    phase: 3,
    phaseLabel: "Design",
    title: "Workflow validation.",
    items: [
      "Refine widget interaction patterns",
      "Clarity on user workflow",
      "Validate with estimation team",
      "Finalising screen viz",
    ],
  },
  {
    num: "W09",
    range: "Feb 23 — 27",
    phase: 3,
    phaseLabel: "Design",
    title: "Workflow validation, cont.",
    items: [
      "Refining the workflow",
      "Estimation-team validation",
      "Sync with WorkCenter team",
    ],
  },
  {
    num: "W10",
    range: "Mar 2 — 6",
    phase: 3,
    phaseLabel: "Design",
    title: "Second workflow.",
    items: [
      "Start of 2nd workflow",
      "After-the-bid project setup",
      "Finalising widgets & flow",
    ],
  },
  {
    num: "W11",
    range: "Mar 9 — 13",
    phase: 3,
    phaseLabel: "Design",
    title: "SME feedback round.",
    items: [
      "2nd workflow refinement",
      "Finalising widgets",
      "SME feedback intake",
    ],
  },
  {
    num: "W12",
    range: "Mar 16 — 20",
    phase: 4,
    phaseLabel: "Refine",
    title: "Iterate on SME notes.",
    items: [
      "Workflow iteration",
      "Widget polish",
      "More SME feedback",
    ],
  },
  {
    num: "W13",
    range: "Mar 23 — 27",
    phase: 4,
    phaseLabel: "Align",
    title: "Modus 2.0 + Trimble Connect.",
    items: [
      "Refinement of workflow",
      "Align design to Modus 2.0",
      "Connect with Nicolas — Trimble Connect",
      "Designing the Documentation Hub",
    ],
  },
  {
    num: "W14",
    range: "Mar 30 — Apr 3",
    phase: 4,
    phaseLabel: "Align",
    title: "Figma → Cursor begins.",
    items: [
      "Refinement of workflow",
      "Modus 2.0 alignment",
      "Documentation Hub",
      "Figma to Cursor",
    ],
  },
  {
    num: "W15",
    range: "Apr 6 — 10",
    phase: 4,
    phaseLabel: "Align",
    title: "Documentation Hub.",
    items: [
      "Refinement",
      "Modus 2.0",
      "Doc Hub continued",
      "Figma to Cursor",
    ],
  },
  {
    num: "W16",
    range: "Apr 13 — 17",
    phase: 5,
    phaseLabel: "Wrap",
    title: "3D Hub Widget.",
    items: [
      "Figma design file → Cursor",
      "Modus alignment",
      "3D Hub Widget with 360° view",
      "Responsive (min/max width) fixes",
    ],
  },
  {
    num: "W17",
    range: "Apr 20 — 24",
    phase: 5,
    phaseLabel: "Wrap",
    title: "Responsive polish.",
    items: [
      "Figma → Cursor",
      "Design system alignment",
      "3D Hub Widget refinement",
      "Responsive fixes",
    ],
  },
  {
    num: "W18",
    range: "Apr 27 — May 1",
    phase: 5,
    phaseLabel: "Wrap",
    title: "Modus + BIM Viewer.",
    items: [
      "Notification card alignment",
      "Short vs. wide widget priority",
      "Budget Pulse density",
      "BIM 3D Viewer content",
      "Connect with Aruna",
    ],
  },
  {
    num: "W19",
    range: "May 4 — 8",
    phase: 5,
    phaseLabel: "Wrap",
    title: "Final polish.",
    items: [
      "Modus alignment",
      "Responsive priority",
      "Budget Pulse copy",
      "Separate file for 3D Viewer",
    ],
  },
];

const phaseStyle: Record<
  Week["phase"],
  { dot: string; name: string }
> = {
  1: {
    dot: "color-mix(in oklch, var(--color-ink) 30%, transparent)",
    name: "Listen",
  },
  2: {
    dot: "var(--color-accent)",
    name: "Map",
  },
  3: {
    dot: "var(--color-ink)",
    name: "Design",
  },
  4: {
    dot: "var(--color-warm)",
    name: "Align",
  },
  5: {
    dot: "var(--color-highlight)",
    name: "Wrap",
  },
};

const PHASES = [
  { id: 1, name: "Listen", weeks: "W01 — W03" },
  { id: 2, name: "Map", weeks: "W04 — W07" },
  { id: 3, name: "Design", weeks: "W08 — W11" },
  { id: 4, name: "Align", weeks: "W12 — W15" },
  { id: 5, name: "Wrap", weeks: "W16 — W19" },
] as const;

export function Timeline() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [activePhase, setActivePhase] = useState<Week["phase"]>(1);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (reduce) {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const scrollBy = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth =
      (el.querySelector("[data-week-card]") as HTMLElement | null)?.offsetWidth ??
      300;
    const step = (cardWidth + 24) * 2;
    el.scrollBy({
      left: dir === "right" ? step : -step,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const dx = e.deltaX;
      const dy = e.deltaY;
      if (Math.abs(dx) > Math.abs(dy)) return;
      if (dy === 0) return;
      const atRightEdge = el.scrollLeft >= max - 1;
      const atLeftEdge = el.scrollLeft <= 0;
      if ((dy > 0 && atRightEdge) || (dy < 0 && atLeftEdge)) return;
      e.preventDefault();
      el.scrollLeft += dy;
    };
    el.addEventListener("wheel", onWheel, { passive: false });

    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setProgress(p);
      setCanLeft(el.scrollLeft > 4);
      setCanRight(el.scrollLeft < max - 4);

      const cards = Array.from(
        el.querySelectorAll<HTMLElement>("[data-week-card]"),
      );
      const center = el.scrollLeft + el.clientWidth / 2;
      let closest: HTMLElement | null = null;
      let closestDist = Infinity;
      for (const c of cards) {
        const cCenter = c.offsetLeft + c.offsetWidth / 2;
        const d = Math.abs(cCenter - center);
        if (d < closestDist) {
          closestDist = d;
          closest = c;
        }
      }
      if (closest) {
        const p = Number(closest.dataset.phase) as Week["phase"];
        if (p && p !== activePhase) setActivePhase(p);
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
    };
  }, [activePhase]);

  return (
    <section
      id="timeline"
      aria-label="Volume II week-by-week timeline"
      className="relative overflow-hidden bg-canvas pt-6 pb-24 md:pt-10 md:pb-36"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-8 border-t border-ink/10 pt-4 md:pt-6">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">Timeline · Vol. II</p>
              <p className="mt-4 max-w-[14rem] font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                <span className="text-ink">19</span> calendar weeks
                <br />
                Jan — May 2026
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-9">
            <RevealWords
              as="h2"
              text="Nineteen weeks, in their own words."
              className="h-display block text-[clamp(2.1rem,5.2vw,4.5rem)] text-ink"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.25vw,1.2rem)] leading-relaxed text-ink-soft">
                Volume II in real-time. Each card is a calendar week from
                January through May 2026 — what was read, mapped, designed,
                and aligned. Drag the strip, scroll horizontally, or use the
                arrows.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-y-6 md:mt-20">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {PHASES.map((p) => {
              const isActive = activePhase === p.id;
              return (
                <motion.span
                  key={p.id}
                  className="relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em]"
                  animate={{ opacity: isActive ? 1 : 0.45 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: phaseStyle[p.id].dot }}
                  />
                  <span className={isActive ? "text-ink" : "text-muted"}>
                    {p.name}
                  </span>
                  <span className="text-muted/70 hidden sm:inline">
                    · {p.weeks}
                  </span>
                </motion.span>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy("left")}
              disabled={!canLeft}
              aria-label="Scroll timeline left"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/15"
              data-cursor-label="Prev"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
                strokeWidth={1.4}
              />
            </button>
            <button
              type="button"
              onClick={() => scrollBy("right")}
              disabled={!canRight}
              aria-label="Scroll timeline right"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/15"
              data-cursor-label="Next"
            >
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.4}
              />
            </button>
          </div>
        </div>

        <div className="relative mt-6 h-px w-full overflow-hidden bg-ink/10">
          <motion.div
            className="absolute inset-y-0 left-0 w-full origin-left bg-ink"
            animate={{ scaleX: progress }}
            transition={{ duration: 0.18, ease: "linear" }}
          />
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar mt-10 cursor-grab overflow-x-auto overflow-y-hidden pb-2 active:cursor-grabbing"
        style={{
          scrollSnapType: "x proximity",
          overscrollBehaviorX: "contain",
          scrollPaddingLeft: "var(--timeline-edge-pad)",
          scrollPaddingRight: "var(--timeline-edge-pad)",
          ["--timeline-edge-pad" as unknown as string]:
            "max(0.625rem, min(2.25rem, 2.5vw), calc((100vw - 100rem) / 4 + 1.5rem))",
        }}
      >
        <div
          className="flex items-stretch gap-5 sm:gap-6"
          style={{
            paddingLeft: "var(--timeline-edge-pad)",
            paddingRight: "var(--timeline-edge-pad)",
            ["--timeline-edge-pad" as unknown as string]:
              "max(0.625rem, min(2.25rem, 2.5vw), calc((100vw - 100rem) / 4 + 1.5rem))",
          }}
        >
          {weeks.map((w, i) => (
            <WeekCard
              key={w.num}
              week={w}
              index={i}
              started={started}
              scrollerRef={scrollerRef}
            />
          ))}
          <div className="w-12 shrink-0" aria-hidden />
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="max-w-xl font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="text-ink">↤ ↦</span> &nbsp;Drag or use the arrows.
            Calendar weeks W01 — W19, sourced from the Weekly WSR spreadsheet.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function WeekCard({
  week,
  index,
  started,
  scrollerRef,
}: {
  week: Week;
  index: number;
  started: boolean;
  scrollerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const dot = phaseStyle[week.phase].dot;
  const phaseName = phaseStyle[week.phase].name;
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    const scroller = scrollerRef.current;
    if (!el || !scroller) return;

    if (reduce) {
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
      return;
    }
    if (!started) return;

    const cardRect = el.getBoundingClientRect();
    const scrollerRect = scroller.getBoundingClientRect();
    const isInitialBatch =
      cardRect.left < scrollerRect.right - 20 &&
      cardRect.right > scrollerRect.left + 20;

    let hasExitedOnce = false;
    let rafId = 0;

    const reveal = () => {
      const delay =
        !hasExitedOnce && isInitialBatch ? Math.min(index * 40, 180) : 0;
      el.style.transitionDelay = `${delay}ms, ${delay}ms`;
      el.style.opacity = "1";
      el.style.transform = "translate3d(0, 0, 0)";
    };

    const hide = () => {
      hasExitedOnce = true;
      el.style.transitionDelay = "0ms, 0ms";
      el.style.opacity = "0";
      el.style.transform = "translate3d(0, 8px, 0)";
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          if (entry.isIntersecting) reveal();
          else hide();
        });
      },
      { root: scroller, threshold: 0.08 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [started, reduce, scrollerRef, index]);

  return (
    <article
      ref={cardRef}
      data-week-card
      data-phase={week.phase}
      data-cursor-label={week.num}
      className="group relative flex w-[260px] shrink-0 flex-col rounded-3xl border border-ink/8 bg-paper p-5 transition-colors duration-300 hover:border-ink/25 sm:w-[280px] sm:p-6 md:w-[300px]"
      style={{
        scrollSnapAlign: "start",
        backfaceVisibility: "hidden",
        willChange: "transform, opacity",
        opacity: 0,
        transform: "translate3d(0, 8px, 0)",
        transition:
          "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-5 right-5 top-0 h-px sm:left-6 sm:right-6"
        style={{ background: dot }}
      />

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: dot }}
          />
          {phaseName}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {String(index + 1).padStart(2, "0")} / 19
        </span>
      </div>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          W
        </span>
        <span className="numeric text-[clamp(3.25rem,4.6vw,4.5rem)] leading-none text-ink">
          {week.num.replace("W", "")}
        </span>
      </div>

      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        {week.range}
      </p>

      <div className="my-5 hairline" aria-hidden />

      <h3 className="font-display text-[15px] font-medium leading-snug text-ink md:text-base">
        {week.title}
      </h3>

      <ul className="mt-4 space-y-2 text-[13px] leading-relaxed text-ink-soft">
        {week.items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Dot
              className="-ml-1.5 mt-1 h-3.5 w-3.5 shrink-0 text-ink/35"
              strokeWidth={3}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-5 bottom-5 h-px scale-x-0 bg-ink/15 transition-transform duration-500 ease-out group-hover:scale-x-100 sm:inset-x-6"
        style={{ transformOrigin: "left center" }}
      />
    </article>
  );
}

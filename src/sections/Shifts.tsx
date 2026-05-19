import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, RevealWords } from "../components/Reveal";

type Insight = { k: string; title: string; body: string };

type Shift = {
  topic: string;
  from: string;
  to: string;
  insights: Insight[];
};

const shifts: Shift[] = [
  {
    topic: "People",
    from: "Products",
    to: "People",
    insights: [
      {
        k: "a",
        title: "Roles, not types.",
        body: "Construction Manager ≠ MEP ≠ PM. Three workflows, not three permission tiers.",
      },
      {
        k: "b",
        title: "One project, many lenses.",
        body: "Schedule for the field, P&L for finance, model for design — same project, different cuts.",
      },
      {
        k: "c",
        title: "Time over features.",
        body: "Persona-first KPIs: taps to decision, not toolbox size.",
      },
    ],
  },
  {
    topic: "Capabilities",
    from: "Disconnected Features",
    to: "Unified Capabilities",
    insights: [
      {
        k: "a",
        title: "One shell, many products.",
        body: "Spectrum, Vista, ProjectSight, Tekla — hosted in one surface, not replaced.",
      },
      {
        k: "b",
        title: "Modus 2.0 everywhere.",
        body: "Same buttons, tables and dialogs across the suite. No bespoke flowers.",
      },
      {
        k: "c",
        title: "Widgets that travel.",
        body: "Reusable across dashboards and personas. No duplicate UI per product.",
      },
    ],
  },
  {
    topic: "Data",
    from: "Fragmented Data",
    to: "Connected Data",
    insights: [
      {
        k: "a",
        title: "One record, many views.",
        body: "Estimating, scheduling, finance and field all read the same source.",
      },
      {
        k: "b",
        title: "Real-time, not re-keyed.",
        body: "A Tekla change updates the schedule. No manual hand-offs between products.",
      },
      {
        k: "c",
        title: "Lineage that holds.",
        body: "Every estimate, change order and close-out traces back to a single thread.",
      },
    ],
  },
];

export function Shifts() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="shifts"
      aria-label="The shifts"
      className="relative overflow-hidden border-y border-ink/10 bg-paper pt-2 pb-8 md:pt-4 md:pb-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 dot-grid opacity-[0.55]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, color-mix(in oklch, var(--color-ink) 18%, transparent), transparent)",
        }}
      />
      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-y-4 pt-8 md:pt-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span aria-hidden className="mr-2 text-ink">§</span>
              The shift &nbsp;·&nbsp; Vol. II
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Source:{" "}
              <span className="text-ink">DSM Vision Workshop</span>
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-12 gap-y-8 pt-12 md:pt-16">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">The transformation</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="h-display text-[clamp(2.4rem,5.4vw,4.75rem)] text-ink">
              <RevealWords text="From product." className="block" />
              <span className="block">
                <RevealWords text="To people." delay={0.12} />
              </span>
            </h2>
            <Reveal delay={0.18}>
              <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.25vw,1.2rem)] leading-relaxed text-ink-soft">
                Three shifts the company is investing in — from product-led
                thinking to people-led, from siloed features to one
                experience, from scattered data into a single, connected
                view. <span className="text-ink">Tap each row</span> to read
                the notes behind it.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-16 border-b border-ink/10 md:mt-20">
          {shifts.map((s, i) => (
            <ShiftRow
              key={s.topic}
              shift={s}
              index={i}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ShiftRow({
  shift,
  index,
  open,
  onToggle,
}: {
  shift: Shift;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <li className="group relative border-t border-ink/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`shift-panel-${index}`}
        data-cursor-label={open ? "Close" : "Open"}
        className="relative block w-full py-10 text-left md:py-12"
      >
        <div className="grid grid-cols-12 items-center gap-y-6">
          <div className="col-span-12 md:col-span-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="text-ink">
                {String(index + 1).padStart(2, "0")}
              </span>{" "}
              &nbsp;/&nbsp; {shift.topic}
            </span>
          </div>

          <div className="col-span-10 md:col-span-4">
            <p className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] italic leading-[1.05] text-muted">
              {shift.from}
            </p>
          </div>

          <div className="col-span-2 flex items-center md:col-span-1 md:justify-center">
            <motion.span
              aria-hidden
              className="flex items-center text-ink"
              animate={
                reduce
                  ? undefined
                  : open
                  ? { x: 0 }
                  : { x: [0, 4, 0] }
              }
              transition={{
                duration: open ? 0.3 : 2.2,
                ease: "easeInOut",
                repeat: open ? 0 : Infinity,
                delay: open ? 0 : index * 0.3,
              }}
            >
              <span className="hidden h-px w-6 bg-ink/40 md:block" />
              <svg
                width="18"
                height="14"
                viewBox="0 0 18 14"
                fill="none"
                className="md:-ml-px"
              >
                <path
                  d="M1 7H17M17 7L11 1M17 7L11 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </div>

          <div className="col-span-10 md:col-span-4">
            <h3 className="h-display text-[clamp(2rem,4vw,3.5rem)] font-medium text-ink">
              {shift.to}
            </h3>
          </div>

          <div className="col-span-2 flex items-center justify-end md:col-span-1">
            <motion.span
              aria-hidden
              animate={{ rotate: open ? 45 : 0 }}
              transition={{
                duration: reduce ? 0.01 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors group-hover:border-ink"
            >
              <Plus className="h-4 w-4" strokeWidth={1.4} />
            </motion.span>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`shift-panel-${index}`}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0.01 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <div className="pb-10 md:pb-14">
              <div className="grid grid-cols-12 gap-y-6">
                <div className="hidden md:col-span-2 md:block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    Notes &nbsp;·&nbsp; {shift.insights.length}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-10">
                  <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 md:grid-cols-3">
                    {shift.insights.map((it, j) => (
                      <motion.li
                        key={it.k}
                        initial={{ y: reduce ? 0 : 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: reduce ? 0.01 : 0.55,
                          delay: reduce ? 0 : 0.08 + j * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative flex h-full flex-col bg-canvas p-5 md:p-6"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                            {it.k}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                            {String(j + 1).padStart(2, "0")} /{" "}
                            {shift.insights.length}
                          </span>
                        </div>
                        <h4 className="mt-6 font-display text-[clamp(1.05rem,1.4vw,1.25rem)] font-medium leading-snug text-ink">
                          {it.title}
                        </h4>
                        <p className="mt-3 text-[13px] leading-relaxed text-ink-soft md:text-[14px]">
                          {it.body}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

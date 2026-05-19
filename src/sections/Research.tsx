import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { Reveal, RevealWords } from "../components/Reveal";
import { JTBDMap } from "./JTBDMap";
import { CompetitorAnalysis } from "./CompetitorAnalysis";
const EASE = [0.22, 1, 0.36, 1] as const;

type Persona = {
  id: string;
  image: string;
  name: string;
  role: string;
  org: string;
  jtbd: string;
  learning: string;
  tags: string[];
};

const personas: Persona[] = [
  {
    id: "bert",
    image: "/personas/bert.png",
    name: "Bert",
    role: "GC Project Manager",
    org: "Rocky Mountain Contracting",
    jtbd:
      "Keep the project on budget, schedule, and scope — even when the world won't.",
    learning:
      "Project leaders are drowning in data scattered across silos. The biggest tax on profitability isn't bad design — it's the hours spent stitching together information that should already be connected. Bert doesn't want another tool for every problem; he wants one place that finally sees the whole project.",
    tags: ["Cross-silo data", "Single source of truth", "Stakeholder alignment"],
  },
  {
    id: "will",
    image: "/personas/will.png",
    name: "Will",
    role: "Trade Project Manager",
    org: "Aspen MEP Design & Consulting",
    jtbd:
      "Bring it in on time, on budget — with the GC still wanting to work with us next year.",
    learning:
      "Sub-trade PMs are squeezed from both sides — schedule pressure from the GC on one end, incomplete drawings and scope changes from design on the other. Will doesn't need more tools; he needs the chaos between estimating, design, and operations to be standardized so he can spend his day managing the project, not the misalignment.",
    tags: ["Trade-side rigor", "Cross-team handoff", "Document control"],
  },
  {
    id: "george",
    image: "/personas/george.png",
    name: "George",
    role: "Estimator",
    org: "Aspen MEP Design & Consulting",
    jtbd: "Fast enough to win the bid. Accurate enough to keep the margin.",
    learning:
      "Estimators live in a permanent tug-of-war between speed and precision. They reuse past projects from memory but have no tool that surfaces relevant precedent automatically. Every estimate carries a quiet anxiety of \u201Cwhat did I miss\u201D — and the IA has to answer that question before George has to ask it.",
    tags: ["Speed vs. accuracy", "Precedent recall", "ERP handoff"],
  },
  {
    id: "jason",
    image: "/personas/jason.png",
    name: "Jason",
    role: "Field Foreman",
    org: "Aspen MEP Design & Consulting",
    jtbd: "Get the work done on time — on the device that's in my pocket.",
    learning:
      "The field doesn't open laptops. Every workflow that lives only on desktop is a workflow that doesn't reach the foreman. Office-to-field communication delays cost more than any single design decision — Jason is the last to know about a change, and the first to get blamed for the schedule slip.",
    tags: ["Mobile-first", "Office-to-field bridge", "Real-time updates"],
  },
  {
    id: "lydia",
    image: "/personas/lydia.png",
    name: "Lydia",
    role: "Procurement Manager",
    org: "Aspen MEP Design & Consulting",
    jtbd: "Stop typing the same purchase order into three different systems.",
    learning:
      "Procurement is where the cracks between systems become visible — every clunky handoff costs the company twice. Pricing volatility means yesterday's data is already wrong. The fix isn't another ERP feature; it's removing the double- and triple-entry that exists today.",
    tags: ["System bridges", "Live pricing", "Anti-rekey"],
  },
];

export function Research() {
  return (
    <section
      id="research"
      aria-label="Phase I — Research"
      className="relative bg-canvas pt-20 pb-28 md:pt-28 md:pb-40"
    >
      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <ResearchCover />

        <PhaseSubsection
          number="01"
          label="Personas"
          headline="Five roles. One shared tax."
          body="Each conversation returned to the same theme — the human becomes the integration layer when systems don't talk. WorkCenter 2.0 had to remove that tax, not add features on top of it."
        >
          <PersonaShowcase personas={personas} />
        </PhaseSubsection>

        <PhaseSubsection
          number="02"
          label="Jobs to be done"
          headline="Office, field, shop — one delivery spine."
          body="Self-perform GCs and specialty subs: who holds schedule and margin in the trailer, who owns production on the deck, and who feeds the line from fab and inventory."
        >
          <JTBDMap />
        </PhaseSubsection>

        <PhaseSubsection
          number="03"
          label="Competitor analysis"
          headline="Incumbents own the dashboard — not the seam."
          body="Three case reads — Autodesk, Procore, SAP — with big illustrative dashboard wireframes (how each product wants you to run the job) and where WorkCenter removes the swivel tax."
        >
          <CompetitorAnalysis />
        </PhaseSubsection>
      </div>
    </section>
  );
}

function ResearchCover() {
  return (
    <>
      {/* Top chapter strip — kept thin and editorial */}
      <div className="flex flex-wrap items-baseline justify-between gap-y-4 border-t border-ink/10 pt-6 md:pt-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span aria-hidden className="mr-2 text-ink">
              §
            </span>
            Phase I &nbsp;·&nbsp; Vol. II
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            The Listening &nbsp;·&nbsp; Weeks 01 — 05
          </p>
        </Reveal>
      </div>

      {/* Monumental title — the word holds the page alone */}
      <h2 className="h-display mt-12 block leading-[0.86] tracking-[-0.025em] text-ink md:mt-20">
        <span className="block text-[clamp(4.5rem,15vw,13.5rem)]">
          <RevealWords text="Research." />
        </span>
      </h2>

      {/* Lower zone — pull-quote left, inline stats right, baselines locked */}
      <div className="mt-10 grid grid-cols-12 items-end gap-y-10 md:mt-14">
        <div className="col-span-12 md:col-span-5">
          <Reveal delay={0.25}>
            <p className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.15] text-ink-soft">
              Listen for five weeks.
              <br />
              <span className="not-italic text-ink">Draw on the sixth.</span>
            </p>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Reveal delay={0.4}>
            <ul className="flex flex-wrap items-end gap-x-10 gap-y-8 sm:gap-x-14 md:justify-end">
              <Stat label="Personas" value="6+" />
              <Stat label="Weeks" value="05" />
              <Stat label="IA maps" value="05" />
              <Stat label="Brief" value="01" />
            </ul>
          </Reveal>
        </div>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <li>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
        {label}
      </p>
      <p className="numeric mt-3 text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.02em] text-ink">
        {value}
      </p>
    </li>
  );
}

export function PhaseHeader({
  chapter,
  source,
  label,
  titleLines,
  intro,
}: {
  chapter: string;
  source: string;
  label: string;
  titleLines: string[];
  intro: string;
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-y-4 border-t border-ink/10 pt-6 md:pt-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span aria-hidden className="mr-2 text-ink">
              §
            </span>
            {chapter} &nbsp;·&nbsp; Vol. II
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            {source}
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-12 gap-y-8 pt-12 md:pt-16">
        <div className="col-span-12 md:col-span-3">
          <Reveal>
            <p className="label">{label}</p>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 className="h-display text-[clamp(2.4rem,5.4vw,4.75rem)] text-ink">
            {titleLines.map((line, i) => (
              <span key={line} className="block">
                <RevealWords text={line} delay={i * 0.12} />
              </span>
            ))}
          </h2>
          <Reveal delay={0.1 + titleLines.length * 0.05}>
            <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.25vw,1.2rem)] leading-relaxed text-ink-soft">
              {intro}
            </p>
          </Reveal>
        </div>
      </div>
    </>
  );
}

export function PhaseSubsection({
  number,
  label,
  headline,
  body,
  children,
}: {
  number: string;
  label: string;
  headline: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mt-24 md:mt-32">
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-4 border-t border-ink/10 pt-8">
        <div className="col-span-12 md:col-span-3">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="text-ink">{number}</span> &nbsp;/&nbsp; {label}
            </p>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-9">
          <Reveal>
            <p className="font-display text-[clamp(1.4rem,2.4vw,2.4rem)] leading-tight text-ink">
              {headline}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
              {body}
            </p>
          </Reveal>
        </div>
      </div>
      {children}
    </div>
  );
}

function PersonaShowcase({ personas }: { personas: Persona[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = personas.length;
  const active = personas[activeIdx];
  const reduce = useReducedMotion();

  const onKey = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (i + 1) % total);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => (i - 1 + total) % total);
      }
    },
    [total]
  );

  // Preload all persona images so swaps are instant
  useEffect(() => {
    personas.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, [personas]);

  return (
    <div
      className="mt-12 md:mt-20"
      role="region"
      aria-label="The cast — five personas"
      tabIndex={0}
      onKeyDown={onKey}
    >
      {/* —— Top rail — plate + role/org only (name lives on dossier + cast strip) —— */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-ink/10 pb-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`plate-${active.id}`}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: reduce ? 0.01 : 0.45, ease: EASE }}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            <span className="text-ink">
              Plate {String(activeIdx + 1).padStart(2, "0")}
            </span>
            <span className="mx-2 text-line">·</span>
            The Cast
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`dek-${active.id}`}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: reduce ? 0.01 : 0.45, ease: EASE }}
            className="max-w-xl text-right font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            <span className="text-ink-soft">{active.role}</span>
            <span className="mx-2.5 text-line">·</span>
            {active.org}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* —— Two-column stage: plate (visual) | narrative stack —— */}
      <div className="mt-8 grid grid-cols-12 items-start gap-x-6 gap-y-10 md:mt-10 lg:gap-x-10">
        {/* LEFT — Persona dossier plate */}
        <div className="col-span-12 lg:col-span-7">
          <figure className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_24px_60px_-30px_rgba(12,12,13,0.2)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={`img-${active.id}`}
                  src={active.image}
                  alt={`${active.name} — ${active.role}, persona dossier`}
                  className="block h-auto w-full"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 1.01 }}
                  transition={{
                    opacity: { duration: reduce ? 0.01 : 0.55, ease: EASE },
                    scale: { duration: reduce ? 0.01 : 1.15, ease: EASE },
                  }}
                />
              </AnimatePresence>
            </div>
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              <span>
                Persona dossier · <span className="text-ink-soft">{active.name}</span>
              </span>
              <span className="tabular-nums text-ink-soft">
                {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* RIGHT — Mandate + insights (single editorial column) */}
        <div className="col-span-12 flex flex-col gap-5 border-t border-ink/10 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.aside
              key={`mandate-${active.id}`}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0.01 : 0.5, ease: EASE }}
              className="relative rounded-2xl border border-ink/10 bg-canvas/60 p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  The Mandate
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums">
                  01
                </p>
              </div>

              <figure className="relative mt-5">
                <span
                  aria-hidden
                  className="absolute -left-0.5 -top-7 select-none font-display text-[4.5rem] leading-none text-ink/10 sm:-top-8 sm:text-[5.25rem]"
                >
                  “
                </span>
                <blockquote className="pl-3 font-display text-[clamp(1.1rem,1.9vw,1.35rem)] italic leading-snug text-ink-soft sm:pl-4">
                  {active.jtbd}
                </blockquote>
              </figure>
            </motion.aside>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.aside
              key={`learn-${active.id}`}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0.01 : 0.5, ease: EASE, delay: reduce ? 0 : 0.04 }}
              className="relative rounded-2xl border border-ink/10 bg-paper p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  What I learned
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums">
                  02
                </p>
              </div>
              <p className="mt-4 text-[14px] leading-relaxed text-ink-soft sm:text-[14.5px]">
                {active.learning}
              </p>

              <div className="mt-6 border-t border-ink/10 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Patterns
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {active.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-ink/12 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-ink-soft"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </AnimatePresence>
        </div>
      </div>

      {/* —— BOTTOM HORIZONTAL CAST STRIP —— */}
      <div className="mt-14 md:mt-20">
        <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            <span className="text-ink">The Cast</span>
          </p>
          <p
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted tabular-nums"
            aria-live="polite"
          >
            <span className="text-ink">
              {String(activeIdx + 1).padStart(2, "0")}
            </span>
            <span className="mx-1 text-line">/</span>
            {String(total).padStart(2, "0")}
            <span className="mx-3 hidden text-line md:inline">·</span>
            <span className="hidden md:inline text-muted-soft">
              ← / → to navigate
            </span>
          </p>
        </div>

        <ul
          role="tablist"
          aria-label="Personas"
          className={clsx(
            "mt-6 -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar",
            "md:mx-0 md:mt-8 md:grid md:grid-cols-5 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
          )}
        >
          {personas.map((p, i) => {
            const isActive = i === activeIdx;
            return (
              <li key={p.id} className="w-[42vw] shrink-0 sm:w-[24vw] md:w-auto">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${p.name}, ${p.role}`}
                  onClick={() => setActiveIdx(i)}
                  onMouseEnter={() => setActiveIdx(i)}
                  onFocus={() => setActiveIdx(i)}
                  data-hover
                  className="group/cast block w-full pt-1 text-left outline-none"
                >
                  {/* Top hairline — fills when active */}
                  <span
                    aria-hidden
                    className={clsx(
                      "block h-px origin-left bg-ink transition-all duration-500",
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0 group-hover/cast:scale-x-[0.4] group-hover/cast:opacity-50"
                    )}
                  />

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <span
                      className={clsx(
                        "font-mono text-[10px] uppercase tracking-[0.22em] tabular-nums transition-colors duration-500",
                        isActive ? "text-ink" : "text-muted"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={clsx(
                        "font-mono text-[9px] uppercase tracking-[0.22em] transition-opacity duration-500",
                        isActive
                          ? "text-ink opacity-100"
                          : "text-muted opacity-0"
                      )}
                    >
                      On stage
                    </span>
                  </div>

                  <p
                    className={clsx(
                      "mt-3 font-display leading-[0.95] tracking-[-0.02em] transition-all duration-500",
                      "text-[clamp(1.6rem,2.4vw,2.25rem)]",
                      isActive
                        ? "text-ink"
                        : "text-ink-soft/70 group-hover/cast:text-ink-soft"
                    )}
                  >
                    {p.name}
                    <span
                      className={clsx(
                        "transition-colors duration-500",
                        isActive ? "text-ink/45" : "text-ink-soft/30"
                      )}
                    >
                      .
                    </span>
                  </p>

                  <p
                    className={clsx(
                      "mt-3 truncate font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-500",
                      isActive ? "text-ink-soft" : "text-muted"
                    )}
                  >
                    {p.role}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

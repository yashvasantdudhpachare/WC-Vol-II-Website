import { Reveal, RevealWords } from "../components/Reveal";

type Cell =
  | { kind: "fundamental"; k: string; title: string; body: string }
  | { kind: "foundation"; title: string; body: string };

const cells: Cell[] = [
  {
    kind: "fundamental",
    k: "01",
    title: "People-Centered",
    body: "Designed for the user's role and responsibilities.",
  },
  {
    kind: "fundamental",
    k: "02",
    title: "AI Enabled",
    body: "Automates decisions, coordination and routine tasks.",
  },
  {
    kind: "fundamental",
    k: "03",
    title: "Connected Data",
    body: "Brings data across products into one view.",
  },
  {
    kind: "fundamental",
    k: "04",
    title: "Predictive",
    body: "Surfaces risks, insights and next steps before they're needed.",
  },
  {
    kind: "foundation",
    title: "Trimble Platform Services",
    body: "The platform underneath every fundamental.",
  },
  {
    kind: "fundamental",
    k: "05",
    title: "Works Anywhere",
    body: "Seamless across desktop, tablet and mobile.",
  },
  {
    kind: "fundamental",
    k: "06",
    title: "Contextual",
    body: "Adapts to what's happening across teams in real time.",
  },
  {
    kind: "fundamental",
    k: "07",
    title: "Unified Experience",
    body: "Capabilities and workflows in one connected system.",
  },
  {
    kind: "fundamental",
    k: "08",
    title: "Extensible",
    body: "Supports integrations, customization and future growth.",
  },
];

export function Fundamentals() {
  return (
    <section
      id="fundamentals"
      aria-label="The fundamentals of the experience"
      className="relative overflow-hidden bg-canvas pt-2 pb-24 md:pt-4 md:pb-32"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-y-4 pt-8 md:pt-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span aria-hidden className="mr-2 text-ink">§</span>
              The fundamentals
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
              <p className="label">Pillars</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <RevealWords
              as="h2"
              text="Part of the fundamentals of this experience."
              className="h-display block text-[clamp(2.25rem,5.2vw,4.5rem)] text-ink"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-[clamp(1rem,1.25vw,1.2rem)] leading-relaxed text-ink-soft">
                Eight ways the WorkCenter experience earns its keep — and the
                one platform underneath them all.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-2 md:mt-20 md:grid-cols-3">
          {cells.map((c, i) =>
            c.kind === "foundation" ? (
              <FoundationCell key="foundation" cell={c} index={i} />
            ) : (
              <FundamentalCell key={c.k} cell={c} index={i} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function FundamentalCell({
  cell,
  index,
}: {
  cell: Extract<Cell, { kind: "fundamental" }>;
  index: number;
}) {
  return (
    <Reveal
      delay={Math.min(index * 0.05, 0.4)}
      className="group relative flex min-h-[240px] flex-col justify-between bg-paper p-7 md:min-h-[280px] md:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
      />
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors duration-500 group-hover:text-canvas/55">
          / {cell.k}
        </span>
        <span className="font-display text-xl text-ink/25 transition-colors duration-500 group-hover:text-canvas/30">
          ●
        </span>
      </div>
      <div className="relative mt-10">
        <h3 className="h-display text-[clamp(1.4rem,1.9vw,1.85rem)] text-ink transition-colors duration-500 group-hover:text-canvas">
          {cell.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-canvas/75 md:text-[15px]">
          {cell.body}
        </p>
      </div>
    </Reveal>
  );
}

function FoundationCell({
  cell,
  index,
}: {
  cell: Extract<Cell, { kind: "foundation" }>;
  index: number;
}) {
  return (
    <Reveal
      delay={Math.min(index * 0.05, 0.4)}
      className="relative flex min-h-[240px] flex-col justify-between overflow-hidden p-7 text-ink md:min-h-[280px] md:p-9"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--color-highlight)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0.38 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70">
          Foundation
        </span>
        <span className="font-display text-xl text-ink">✦</span>
      </div>
      <div className="relative mt-10">
        <h3 className="h-display text-[clamp(1.4rem,1.9vw,1.85rem)] text-ink">
          {cell.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-ink/75 md:text-[15px]">
          {cell.body}
        </p>
      </div>
    </Reveal>
  );
}

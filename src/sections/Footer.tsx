import { Reveal, RevealWords } from "../components/Reveal";

const roster: Array<{ role: string; names: string }> = [
  { role: "Product · PRD", names: "Neil Cadsawan" },
  { role: "Stakeholder review", names: "Victor" },
  { role: "Design sync", names: "Olivia" },
  { role: "Trimble Connect · BIM", names: "Nicolas, Aruna" },
  { role: "Pre-bid · workflow 1", names: "Estimation team" },
  { role: "Post-bid · workflow 2", names: "WorkCenter SMEs" },
  { role: "Peer review · Vol. II", names: "The WorkCenter design team" },
];

const sitemap: Array<[string, string]> = [
  ["Intro", "#intro"],
  ["Timeline", "#timeline"],
  ["Research", "#research"],
  ["Refinement", "#refinement"],
  ["Delivery", "#delivery"],
  ["Process", "#process"],
  ["FAQs", "#faqs"],
];

const upNext: Array<{ phase: string; title: string }> = [
  { phase: "Phase 2", title: "Unified data · persona permissions" },
  { phase: "Phase 3", title: "Agentic · cross-product workflows" },
  { phase: "Phase 4", title: "Platform ecosystem" },
];

export function Footer() {
  return (
    <footer className="relative bg-canvas">
      {/* Chapter break — matches the Intro section's centered hairline-flanked label */}
      <div className="border-t border-ink/10">
        <div className="mx-auto max-w-[100rem] px-5 pt-20 pb-10 sm:px-8 md:pt-28 md:pb-14 lg:px-12">
          <Reveal>
            <div className="flex items-center justify-center gap-4">
              <span aria-hidden className="h-px w-12 bg-ink/20 md:w-24" />
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink">
                Acknowledgments · Vol. II
              </p>
              <span aria-hidden className="h-px w-12 bg-ink/20 md:w-24" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main acknowledgments band */}
      <div className="mx-auto grid max-w-[100rem] grid-cols-12 gap-y-12 px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <div className="col-span-12 md:col-span-3">
          <Reveal>
            <p className="label">In gratitude</p>
            <p className="mt-4 max-w-[14rem] font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="text-ink">Vol. II</span> shipped
              <br />
              Jan — May 2026
            </p>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-9">
          <RevealWords
            as="h2"
            text="Nineteen weeks. In good company."
            className="h-display block text-[clamp(2.25rem,5.2vw,4.5rem)] text-ink"
          />

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[clamp(1rem,1.15vw,1.15rem)] leading-relaxed text-ink-soft">
              Every screen here passed through someone&apos;s review, sync, or
              honest take. Thanks to the people who shaped what got built —
              including the design team who walked through Vol. II in peer
              review and helped sharpen the story.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-14 border-y border-ink/10">
              {roster.map((r, i) => (
                <li
                  key={r.role}
                  className={`grid grid-cols-12 items-baseline gap-x-6 gap-y-1 py-5 ${
                    i > 0 ? "border-t border-ink/8" : ""
                  }`}
                >
                  <span className="col-span-12 font-mono text-[10px] uppercase tracking-[0.24em] text-muted md:col-span-5">
                    {r.role}
                  </span>
                  <span className="col-span-12 text-[clamp(1rem,1.2vw,1.2rem)] font-medium text-ink md:col-span-7">
                    {r.names}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      {/* Utility band — sitemap, roadmap preview, colophon */}
      <div className="border-t border-ink/10 bg-canvas">
        <div className="mx-auto grid max-w-[100rem] grid-cols-12 gap-y-12 px-5 py-14 sm:px-8 md:py-20 lg:px-12">
          <Reveal className="col-span-6 md:col-span-3">
            <p className="label">Sitemap</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {sitemap.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="ink-link text-ink">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-5" delay={0.05}>
            <p className="label">Up next on the roadmap</p>
            <ul className="mt-5 space-y-3.5">
              {upNext.map((n) => (
                <li
                  key={n.phase}
                  className="flex items-baseline gap-4 text-[14px] leading-snug text-ink"
                >
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {n.phase}
                  </span>
                  <span>{n.title}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="col-span-6 md:col-span-4" delay={0.1}>
            <p className="label">Colophon</p>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted">
              Designed in Figma. Coded in Cursor.
              <br />
              Set in Space Grotesk, Inter and JetBrains Mono.
            </p>
          </Reveal>

          <div className="col-span-12 mt-2 flex flex-col gap-3 border-t border-ink/10 pt-8 text-[11px] uppercase tracking-[0.22em] text-muted md:flex-row md:items-center md:justify-between">
            <p>Trimble · WorkCenter 2.0 · Volume II</p>
            <p>Internal showcase · 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

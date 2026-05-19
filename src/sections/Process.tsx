import { Reveal, RevealWords } from "../components/Reveal";

const phases = [
  {
    n: "Phase I",
    w: "W27–W29",
    title: "Read & Listen.",
    italic: "Like all second halves do, this one started by re-reading our own brief.",
    body: "I read the PRD twice. Then sat with the WorkCenter PM, the design lead, and shadowed each persona during real Trimble onboardings. The goal of this phase was not to design anything yet — it was to be fluent in the language of the people who would use the product.",
  },
  {
    n: "Phase II",
    w: "W30–W32",
    title: "Map & Model.",
    italic: "Next, the AECO information architecture took shape.",
    body: "I mapped how the personas — Construction Managers, Self-Performing crews, MEPs and PMs — interact with each phase of construction. Then I wrote down the jobs each one was hiring WorkCenter to do, in the most boring sentences I could write. That JTBD matrix became the brief for everything after.",
  },
  {
    n: "Phase III",
    w: "W33–W36",
    title: "Align & Document.",
    italic: "Once the team understood the people, we aligned the system.",
    body: "Every widget got re-drawn against Modus 2.0. Every interaction got documented in a hub the wider team could read without me in the room. I wanted to leave behind a system, not just files — the Documentation Hub is the artifact most of the team uses week-to-week now.",
  },
  {
    n: "Phase IV",
    w: "W37–W42",
    title: "Design & Iterate.",
    italic: "Six dashboards. Eight widgets. Two end-to-end workflows.",
    body: "Six persona-specific dashboards, eight Modus-aligned widgets, two start-to-finish workflows. Every screen was tested with at least one real Trimble user. The 'less is more' lens was applied to anything that looked financial — fewer dropdowns, more meaning.",
  },
  {
    n: "Phase V",
    w: "W43–W45",
    title: "Wrap & Present.",
    italic: "Every chapter needs a sign-off.",
    body: "Volume II wrapped with the Documentation Hub becoming the single source of truth — every Modus 2.0 alignment, every persona workflow, every widget decision — readable without me in the room. This scrollable pitch you're reading is part of the wrap: design presented in the same medium it was prototyped in.",
  },
] as const;

export function Process() {
  return (
    <section id="process" className="relative bg-canvas py-32 md:py-48">
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-12 pb-16 md:pb-24">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">Process · Vol. II · 19 weeks, five phases</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <RevealWords
              as="h2"
              text="A systematic, tailored process."
              className="h-display block text-[clamp(2.25rem,5.4vw,4.75rem)] text-ink"
            />
          </div>
        </div>

        <ol className="space-y-20 border-t border-ink/10 pt-12 md:space-y-32 md:pt-20">
          {phases.map((p, i) => (
            <li key={p.n} className="grid grid-cols-12 gap-y-6">
              <div className="col-span-12 md:col-span-3 md:sticky md:top-[calc(var(--nav-h)+2rem)] md:self-start">
                <Reveal>
                  <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-muted">
                    {p.n}
                  </p>
                  <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.22em] text-ink">
                    {p.w}
                  </p>
                  <p className="mt-12 font-display text-[6rem] leading-none text-ink/10 md:text-[8rem]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </Reveal>
              </div>

              <div className="col-span-12 md:col-span-9">
                <RevealWords
                  as="h3"
                  text={p.title}
                  className="h-display block text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
                />
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.4vw,1.3rem)] italic leading-relaxed text-muted">
                    {p.italic}
                  </p>
                  <p className="mt-6 max-w-2xl text-[clamp(1rem,1.2vw,1.15rem)] leading-relaxed text-ink-soft">
                    {p.body}
                  </p>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

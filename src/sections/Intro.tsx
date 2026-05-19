import { Reveal, RevealWords } from "../components/Reveal";

const team: Array<{ name: string; role: string; isMe?: boolean }> = [
  { name: "Neil Cadsawan", role: "UX Manager · Lead" },
  { name: "Dara Bedick", role: "UX Manager" },
  { name: "Carrie Rozzo", role: "UX Designer" },
  { name: "Aruna Chandroo", role: "UX Designer" },
  { name: "Olivia Van", role: "UX Design Intern" },
  { name: "Yash Dudhpachare", role: "UX Design Intern", isMe: true },
];

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function Intro() {
  return (
    <>
      <section id="intro" className="relative bg-canvas pt-32 md:pt-48">
        <div className="mx-auto grid max-w-[100rem] grid-cols-12 gap-y-16 px-5 pb-24 sm:px-8 md:pb-32 lg:px-12">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">A pitch, in three notes</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <RevealWords
              as="p"
              text="It feels like three projects in one — research, system design and product delivery — all pointed at the same idea: one single hub for AECO."
              className="h-display block text-[clamp(2.25rem,5.4vw,4.75rem)] text-ink"
              duration={0.9}
            />
          </div>
        </div>
      </section>

      <section
        aria-label="The team"
        className="relative overflow-hidden border-y border-ink/10 bg-paper py-20 md:py-28"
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
          <Reveal>
            <div className="mx-auto flex items-center justify-center gap-4">
              <span
                aria-hidden
                className="h-px w-12 bg-ink/20 md:w-24"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-ink">
                The team · Vol. II
              </p>
              <span
                aria-hidden
                className="h-px w-12 bg-ink/20 md:w-24"
              />
            </div>
            <p className="mx-auto mt-5 max-w-xl text-center text-[15px] leading-relaxed text-muted">
              Six designers shaping WorkCenter 2.0 across Trimble Buildings.
              Led by Neil Cadsawan — the project&apos;s owner since day one.
            </p>
          </Reveal>

          <ul className="mt-14 grid grid-cols-1 gap-y-10 sm:grid-cols-2 md:mt-16 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
            {team.map((m, i) => (
              <li key={m.name}>
                <Reveal delay={i * 0.05}>
                  <div className="group flex items-center gap-4">
                    <div
                      className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-canvas text-[12px] font-medium uppercase tracking-wider text-ink-soft transition-colors group-hover:border-ink/40"
                      style={
                        m.isMe
                          ? {
                              boxShadow:
                                "0 0 0 3px var(--color-highlight), 0 0 0 4px color-mix(in oklch, var(--color-ink) 12%, transparent)",
                            }
                          : undefined
                      }
                    >
                      {initials(m.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-base font-medium leading-snug text-ink md:text-lg">
                        {m.name}
                        {m.isMe ? (
                          <span className="ml-2 align-middle text-[10px] uppercase tracking-[0.22em] text-muted">
                            (me)
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted">
                        {m.role}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, color-mix(in oklch, var(--color-ink) 18%, transparent), transparent)",
          }}
        />
      </section>

      <section className="relative bg-canvas py-24 md:py-32">
        <div className="mx-auto grid max-w-[100rem] grid-cols-12 gap-y-12 px-5 sm:px-8 lg:px-12">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">The product, in brief</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-6">
            <Reveal delay={0.06}>
              <p className="text-[clamp(1.15rem,1.5vw,1.35rem)] leading-relaxed text-ink-soft">
                <span className="italic text-ink">WorkCenter 2.0</span> is
                Trimble Buildings&apos; single hub for AECO workflows — a calm,
                consolidated interface that replaces the scattered tools
                Construction Managers, MEPs, schedulers and Self-Performing
                crews juggle today. The vision: one place to run a project,
                from plan to closed-out job.
              </p>
              <p className="mt-6 text-[clamp(1.15rem,1.5vw,1.35rem)] leading-relaxed text-ink-soft">
                It&apos;s a cross-functional effort — the WorkCenter product
                team, AECO domain experts and the Modus 2.0 design system
                team. Volume II focused on persona workflows, hi-fi dashboards
                and the Documentation Hub the wider team works against
                week-to-week.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-2 md:col-start-11">
            <Reveal delay={0.12}>
              <div className="paper-soft p-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Domain
                </p>
                <p className="font-display mt-2 text-base font-medium text-ink">
                  AECO
                </p>
                <div className="my-4 hairline" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Design system
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  Modus 2.0
                </p>
                <div className="my-4 hairline" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Tools
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  Figma · Cursor
                </p>
                <div className="my-4 hairline" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  Window
                </p>
                <p className="mt-2 text-sm text-ink-soft">
                  Jan — May 2026
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted">
                  Volume II
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

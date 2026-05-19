import { RevealWords, Reveal } from "../components/Reveal";

export function PullQuote() {
  return (
    <section className="relative bg-ink-deep py-32 text-canvas md:py-48">
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 50%, color-mix(in oklch, var(--color-accent) 35%, transparent), transparent)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[100rem] grid-cols-12 gap-y-12 px-5 sm:px-8 lg:px-12">
        <div className="col-span-12 md:col-span-2">
          <Reveal>
            <p className="label-dark">Why this matters</p>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-10">
          <blockquote className="relative">
            <span
              aria-hidden
              className="font-display absolute -left-2 -top-12 text-[10rem] leading-none text-canvas/10 md:-left-6 md:-top-16 md:text-[16rem]"
            >
              “
            </span>
            <RevealWords
              as="p"
              text="WorkCenter isn't another tool. It's the place from which AECO teams run the work — pulling estimates, schedules, MEP coordination and field reports into one single, calm interface."
              className="h-display block text-[clamp(1.85rem,4vw,4rem)] text-canvas"
              duration={0.95}
            />
          </blockquote>
        </div>

        <div className="col-span-12 mt-8 grid grid-cols-12 gap-y-4 border-t border-canvas/10 pt-10 md:mt-12">
          <Reveal className="col-span-6 md:col-span-3" delay={0.1}>
            <p className="text-[11px] uppercase tracking-[0.22em] text-canvas/50">
              From
            </p>
            <p className="font-display mt-2 text-lg text-canvas">
              The product pitch
            </p>
          </Reveal>
          <Reveal className="col-span-6 md:col-span-3" delay={0.15}>
            <p className="text-[11px] uppercase tracking-[0.22em] text-canvas/50">
              Audience
            </p>
            <p className="font-display mt-2 text-lg text-canvas">
              AECO leaders + CMs
            </p>
          </Reveal>
          <Reveal className="col-span-12 md:col-span-3 md:col-start-10" delay={0.2}>
            <p className="text-[11px] uppercase tracking-[0.22em] text-canvas/50">
              In one line
            </p>
            <p className="font-display mt-2 text-lg text-canvas">
              Less switching. More building.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { Reveal, RevealWords } from "../components/Reveal";
import { Accordion } from "../components/Accordion";

const items = [
  {
    q: "What exactly is WorkCenter 2.0?",
    a: (
      <>
        A single hub for AECO workflows — one place where Construction Managers,
        MEP coordinators and PMs can run a job from estimate to close-out. Today
        Trimble&apos;s tools are powerful but scattered. WorkCenter 2.0 pulls
        them onto one canvas, in the language of the people who use them.
      </>
    ),
  },
  {
    q: "Why a single hub, and not just better integrations?",
    a: (
      <>
        Integrations move data, not attention. The job sites I visited didn&apos;t
        say &quot;we need our tools to talk&quot; — they said &quot;we waste an
        hour a day re-checking the same number in three places.&quot; A single
        hub solves attention, not just data.
      </>
    ),
  },
  {
    q: "Which personas did you research?",
    a: (
      <>
        Construction Managers, MEP coordinators, Self-Performing crews, Project
        Managers, Schedulers and Estimators. Six in total. Each one was mapped
        into Trimble&apos;s AECO information architecture and given a JTBD
        matrix.
      </>
    ),
  },
  {
    q: "Why did you align everything to Modus 2.0?",
    a: (
      <>
        Modus 2.0 is Trimble&apos;s design system. If WorkCenter looks and feels
        like the other surfaces in the suite, users don&apos;t pay a
        re-learning cost when they cross apps. Familiarity is the cheapest
        delight there is.
      </>
    ),
  },
  {
    q: "How was this site built?",
    a: (
      <>
        Designed in Figma, prototyped and presented through Cursor. The same
        flow used for the WorkCenter screens — it lets the team experience the
        design end-to-end rather than just look at frames. This pitch is one of
        those prototypes.
      </>
    ),
  },
  {
    q: "What didn't make it into the final pitch?",
    a: (
      <>
        Two ideas I&apos;m proud of: a project-health rollup widget and a
        mobile-first field reporter. Both got prototyped, both got de-scoped
        for v1. They live in the docs hub waiting for the right quarter — which
        is exactly where good ideas belong when the time isn&apos;t right yet.
      </>
    ),
  },
  {
    q: "What is the one sentence summary?",
    a: (
      <>
        WorkCenter 2.0 is the calm interface AECO has been waiting for —
        designed against six real personas, aligned to Modus 2.0, and ready
        for the build.
      </>
    ),
  },
];

export function FAQs() {
  return (
    <section id="faqs" className="relative bg-canvas py-32 md:py-48">
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-12 pb-12 md:pb-20">
          <div className="col-span-12 md:col-span-3">
            <Reveal>
              <p className="label">FAQs</p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-9">
            <RevealWords
              as="h2"
              text="Things I get asked the most."
              className="h-display block text-[clamp(2.25rem,5.4vw,4.75rem)] text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-12">
          <div className="col-span-12 md:col-span-9 md:col-start-4">
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}

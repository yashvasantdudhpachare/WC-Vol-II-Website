import { PhaseHeader, PhaseSubsection } from "./Research";

export function Refinement() {
  return (
    <section
      id="refinement"
      aria-label="Phase II — Refinement"
      className="relative bg-canvas pt-20 pb-28 md:pt-28 md:pb-40"
    >
      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <PhaseHeader
          chapter="Phase II"
          source="The Shaping · Weeks 06 — 13"
          label="The Shaping"
          titleLines={["Consolidate.", "Audit.", "Edit out the weight."]}
          intro="With the personas as the brief, this phase was about aligning every widget to Modus 2.0, building a Documentation Hub the wider team could read, and re-auditing financial widgets one by one through a 'less, deliberately' lens — the kind of edit that doesn't add features but removes weight."
        />

        {/* Subsections go here. Use the same shell as Research:
            <PhaseSubsection
              number="01"
              label="Documentation Hub"
              headline="…"
              body="…"
            >
              …content…
            </PhaseSubsection>

            <PhaseSubsection
              number="02"
              label="Modus 2.0 Audit"
              headline="…"
              body="…"
            >
              …content…
            </PhaseSubsection>

            <PhaseSubsection
              number="03"
              label="Cognitive pass"
              headline="…"
              body="…"
            >
              …content…
            </PhaseSubsection>
        */}

        <PhaseSubsection
          number="01"
          label="Coming next"
          headline="Subsections to be added."
          body="Drop in Documentation Hub, Modus 2.0 audit, and the widget cognitive pass — each as its own subsection. Same shell as Research uses for Personas."
        />
      </div>
    </section>
  );
}

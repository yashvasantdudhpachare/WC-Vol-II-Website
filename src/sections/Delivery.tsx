import { PhaseHeader, PhaseSubsection } from "./Research";

export function Delivery() {
  return (
    <section
      id="delivery"
      aria-label="Phase III — Delivery"
      className="relative bg-canvas pt-20 pb-28 md:pt-28 md:pb-40"
    >
      <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <PhaseHeader
          chapter="Phase III"
          source="The Wrap · Weeks 14 — 19"
          label="The Wrap"
          titleLines={["Workflows.", "Dashboards.", "Docs the team can read."]}
          intro="Two end-to-end persona workflows, six hi-fi dashboards, and a Documentation Hub the wider team uses to read every Modus 2.0 decision without me in the room. The pitch you're reading is the wrap-up of that work — designs presented in the same medium they were prototyped in."
        />

        {/* Subsections go here. Use the same shell:
            <PhaseSubsection
              number="01"
              label="Workflows"
              headline="…"
              body="…"
            >
              …content…
            </PhaseSubsection>

            <PhaseSubsection
              number="02"
              label="Dashboards"
              headline="…"
              body="…"
            >
              …content…
            </PhaseSubsection>

            <PhaseSubsection
              number="03"
              label="Documentation Hub"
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
          body="Drop in the two persona workflows, six dashboards, and the Documentation Hub here — each as its own subsection."
        />
      </div>
    </section>
  );
}

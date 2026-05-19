import { Reveal } from "../components/Reveal";

type CaseStudy = {
  id: string;
  index: string;
  vendor: string;
  productLine: string;
  deck: string;
  /** Reference UI captures — replaces wireframe when present. */
  dashboardImages?: { src: string; caption: string; alt: string }[];
  onScreen: string[];
  controlModel: string;
  wcContrast: string;
};

const PROCORE_SHOTS = [
  {
    src: "/competitors/procore-project-overview.png",
    caption:
      "Project home — Seattle Corridor Railway (Insights rail, open items, timeline)",
    alt: "Procore project home for Seattle Corridor Railway with black top nav, sub-nav modules (Budget, Document Management, Daily Log, Drawings, Equipment, Submittals, Meetings, Photos, Tasks), Course of Construction status badge, project timeline strip, My Open Items list with overdue RFIs and an observation, and an Insights sidebar on the right showing Submit Daily Logs best practice with a trend chart and weekly entry tracker.",
  },
];

const SAP_ENTERPRISE_SHOTS = [
  {
    src: "/competitors/sap-procurement-overview.png",
    caption:
      "SAP Fiori — Procurement Overview: KPI strip, supplier performance / globalization charts, workload tiles, purchase requisitions, and due deliveries queues",
    alt: "SAP Fiori Procurement Overview dashboard showing KPI tiles, supplier performance and globalization charts, workload modules, purchase requisitions table, and due deliveries list",
  },
  {
    src: "/competitors/salesforce-sales-team-dream-dashboard.png",
    caption:
      "Salesforce Lightning — Sales Team Dream Dashboard (often adjacent in GC/owner accounts for commercial pipeline read; not SAP)",
    alt: "Salesforce Lightning Sales Team Dream Dashboard with pipeline KPIs, opportunity funnel charts, and sales activity widgets",
  },
];

const AUTODESK_INSIGHT_SHOTS = [
  {
    src: "/competitors/autodesk-insight-risk.png",
    caption: "Insight · Risk — subcontractor risk today, factor tiles (quality, design, RFI, safety), Construction IQ",
    alt: "Autodesk Construction Cloud Insight Risk dashboard with subcontractor list and risk factor widgets",
  },
  {
    src: "/competitors/autodesk-insight-safety.png",
    caption: "Insight · Safety — risk summary tiles and subcontractor × category heat matrix",
    alt: "Autodesk Construction Cloud Insight Safety dashboard with heat map and high risk subcontractors",
  },
  {
    src: "/competitors/autodesk-insight-quality-risk.png",
    caption: "Insight · Risk — Quality risk factors with issue table (Construction IQ)",
    alt: "Autodesk Construction Cloud Insight Quality risk factors and issues list",
  },
];

const CASES: CaseStudy[] = [
  {
    id: "autodesk",
    index: "01",
    vendor: "Autodesk",
    productLine: "Construction Cloud · Insight (Risk, Safety, Quality)",
    deck:
      "Insight is where ACC compresses portfolio and project risk into tiles, lists, and heat maps — the GC reads health before opening the model.",
    dashboardImages: AUTODESK_INSIGHT_SHOTS,
    onScreen: [
      "Sidebar: My Dashboard, Risk, Design, Project Controls, Quality, Safety, Commissioning",
      "Risk: subcontractor roll-up with High / Med / Low bands and Construction IQ callouts",
      "Factor tiles: counts for high-risk subs, issues, water risk, overdue items — filter the table below",
      "Safety: KPI strip + subcontractor × category heat map for fast pattern read",
      "Quality / Risk: metric cards drill into an issues grid (ID, assignee, status, days open)",
    ],
    controlModel:
      "Control is dashboard-led: filter Construction IQ signals, chase overdue and high-risk queues, and drive accountability in the trailer before work hits the deck.",
    wcContrast:
      "WorkCenter still has to stitch what ACC doesn’t own — ERP cost, fab releases, and Trimble field tools — without making the PM re-tell the same story in another system.",
  },
  {
    id: "procore",
    index: "02",
    vendor: "Procore",
    productLine: "Project home · Daily ops + Insights (Field, Submittals, RFIs)",
    deck:
      "The project home stages the day before the PM ever opens a module — status, timeline, overdue items, and an Insights rail that nudges the next action.",
    dashboardImages: PROCORE_SHOTS,
    onScreen: [
      "Black top nav with company switcher (Vertigo Construction · Seattle Corridor Railway), global search, app launcher",
      "Sub-nav strip: Budget, Document Management, Daily Log, Drawings, Equipment, Submittals, Meetings, Photos, Tasks",
      "Project header: name, address, weather, status badge (Course of Construction), Quick Create CTA",
      "Project Timeline 2/12/2024 – 3/13/2026 with milestone diamonds and an in-flight marker",
      "Open Items: My Open Items vs All, grouped by Due Date — Overdue (22) with RFIs and an Observation, each with status chip and inline action",
      "Right Insights sidebar: Submit Daily Logs best practice, average days-to-complete trend, weekly entry tracker, Pending and At-Risk Submittals card",
    ],
    controlModel:
      "Control is procedural with a nudge layer: follow the tool’s workflow, let Insights surface the next overdue RFI or missing daily log, and keep every artifact in Procore so the trailer agrees on one log.",
    wcContrast:
      "WorkCenter targets the same swivel tax with a Trimble-first spine — fewer hops when finance, fab, and field tools still live elsewhere, without re-typing the daily story.",
  },
  {
    id: "sap",
    index: "03",
    vendor: "SAP",
    productLine:
      "S/4HANA / Business One — dense Fiori procurement overview; Salesforce Lightning often alongside for CRM / pipeline tiles",
    deck:
      "Procurement Overview packs KPIs, supplier analytics, requisition and delivery queues on one Fiori surface — the money path. Many GC and owner stacks also run Salesforce Lightning in parallel for pipeline, opportunity, and account motion (separate product from SAP; see second capture).",
    dashboardImages: SAP_ENTERPRISE_SHOTS,
    onScreen: [
      "Procurement Overview: KPI strip (e.g. due today, blocked, in approval) anchoring the day’s exceptions",
      "Charts: supplier performance, globalization, and related spend / risk reads above the fold",
      "Tiles: workload shortcuts (supplier invoices, contacts, custom Fiori tiles) for procurement operators",
      "Grids: purchase requisitions, requisitions awaiting approval, due deliveries — queue throughput next to analytics",
      "Adjacent CRM: Salesforce Lightning pipeline and opportunity dashboards often sit beside ERP in the same account for commercial read (not SAP UI)",
    ],
    controlModel:
      "Control is role-based and batch-tuned: post, reconcile, approve — optimized for finance and procurement compliance.",
    wcContrast:
      "WorkCenter treats SAP as authority for money while surfacing what crews need without re-typing the same PO story three times.",
  },
];

function visualStripLabel(c: CaseStudy): string {
  if (!c.dashboardImages?.length) return "Dashboard read — illustrative wireframe";
  if (c.id === "autodesk") return "Reference captures · ACC Insight (research)";
  if (c.id === "sap") return "Reference captures · SAP Fiori + Salesforce Lightning (research)";
  if (c.id === "procore") return "Reference captures · Procore project home (research)";
  return "Reference captures · Enterprise dashboards (research)";
}

function CaseStudyVisual({ c }: { c: CaseStudy }) {
  if (c.dashboardImages?.length) {
    return (
      <div className="divide-y divide-ink/10">
        {c.dashboardImages.map((shot) => (
          <figure key={shot.src} className="m-0 bg-canvas">
            <img
              src={shot.src}
              alt={shot.alt}
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-ink/10 bg-paper px-4 py-2.5 font-mono text-[9.5px] uppercase leading-snug tracking-[0.18em] text-muted sm:px-5">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return null;
}

export function CompetitorAnalysis() {
  return (
    <div className="mt-10 md:mt-14">
      <div className="flex flex-col gap-16 md:gap-[4.5rem]">
        {CASES.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <article className="border-t border-ink/10 pt-12 first:border-t-0 first:pt-0 md:pt-14 first:md:pt-0">
              <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    Case study · {c.index}
                  </p>
                  <h4 className="font-display mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink">
                    {c.vendor}
                  </h4>
                  <p className="mt-2 max-w-2xl font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted sm:text-[11px]">
                    {c.productLine}
                  </p>
                </div>
              </header>

              <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-ink-soft md:text-[15px]">
                {c.deck}
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_28px_70px_-36px_rgba(12,12,13,0.22)]">
                <div className="border-b border-ink/10 bg-canvas px-4 py-2.5 sm:px-5">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                    {visualStripLabel(c)}
                  </p>
                </div>
                <div className="bg-canvas">
                  <CaseStudyVisual c={c} />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    What&apos;s on this screen
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13px] leading-snug text-ink-soft">
                    {c.onScreen.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/35" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    How teams run the job inside it
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-ink-soft md:text-[15px]">
                    {c.controlModel}
                  </p>
                  <div className="mt-6 rounded-xl border border-accent/20 bg-accent/[0.06] px-4 py-4 sm:px-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                      WorkCenter contrast
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-ink">{c.wcContrast}</p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-14 border-t border-ink/10 pt-6 text-center text-[11px] leading-relaxed text-muted">
        Where shown, Autodesk Construction Cloud, Procore, SAP Fiori, and Salesforce Lightning screenshots are reference
        captures for research — not guaranteed to match any tenant&apos;s live configuration.{" "}
        <a
          href="https://www.figma.com/design/43SM8OWbCizCo8VAu4EkZk/WC-2.0--Personas---Workflows-2026?node-id=2539-31311"
          target="_blank"
          rel="noreferrer"
          className="text-ink-soft underline decoration-ink/20 underline-offset-2 hover:text-ink"
        >
          WC 2.0 mood board (Figma)
        </a>{" "}
        · Autodesk, Procore, SAP, Salesforce, and respective product names are trademarks of their respective owners.
      </p>
    </div>
  );
}

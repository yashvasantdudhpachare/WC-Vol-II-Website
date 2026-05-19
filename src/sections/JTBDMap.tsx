import { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import { Building2, HardHat, Warehouse } from "lucide-react";

export type JtbdPersonaId =
  | "owner-execs"
  | "operations-mgr"
  | "project-manager"
  | "project-engineer"
  | "scheduler"
  | "purchasing-agent"
  | "superintendent"
  | "foreman"
  | "field-technician"
  | "safety-manager"
  | "quality-manager"
  | "production-mgr"
  | "fabricator"
  | "warehouse-mgr";

type EnvId = "office" | "field" | "warehouse";

type PersonaCard = {
  id: JtbdPersonaId;
  title: string;
  description: string;
};

type EnvRow = {
  id: EnvId;
  label: string;
  description: string;
  personas: PersonaCard[];
};

const ENVIRONMENTS: EnvRow[] = [
  {
    id: "office",
    label: "Office",
    description:
      "Central command, responsible for the project's schedule, budget, and quality.",
    personas: [
      {
        id: "owner-execs",
        title: "Owner / Execs",
        description:
          "Monitors profitability, approves major decisions, manages clients.",
      },
      {
        id: "operations-mgr",
        title: "Operations Mgr",
        description:
          "Allocates labor / equipment, oversees all projects, resolves x-project issues.",
      },
      {
        id: "project-manager",
        title: "Project Manager",
        description:
          "Controls budgets, coordinates materials, manages schedules.",
      },
      {
        id: "project-engineer",
        title: "Project Engineer",
        description:
          "Manages docs, tracks progress and issues, pushes along day-to-day flows.",
      },
      {
        id: "scheduler",
        title: "Scheduler",
        description:
          "Maintains the critical path and lookahead schedules, collects progress, analyzes risks.",
      },
      {
        id: "purchasing-agent",
        title: "Purchasing Agent",
        description:
          "Maintains vendor relationships, sources materials, issues POs and tracks deliveries.",
      },
    ],
  },
  {
    id: "field",
    label: "Field",
    description:
      "Onsite execution teams, responsible for constructing the project.",
    personas: [
      {
        id: "superintendent",
        title: "Superintendent",
        description:
          "Plans and runs daily work, coordinates trades, resolves field issues.",
      },
      {
        id: "foreman",
        title: "Foreman",
        description:
          "Directs crew tasks, tracks production, communicates field needs upward.",
      },
      {
        id: "field-technician",
        title: "Field Technician",
        description:
          "Installs work to spec, tracks time and materials, reports issues.",
      },
      {
        id: "safety-manager",
        title: "Safety Manager",
        description:
          "Inspects safety conditions, delivers trainings, investigates accidents.",
      },
      {
        id: "quality-manager",
        title: "Quality Manager",
        description:
          "Performs inspections, tracks compliance, and catches issues.",
      },
    ],
  },
  {
    id: "warehouse",
    label: "WH / Shop",
    description:
      "Responsible for fabricating assemblies and managing inventory to supply the field.",
    personas: [
      {
        id: "production-mgr",
        title: "Production Mgr.",
        description:
          "Sequences work orders, balances labor / machines, tracks WIP and quality.",
      },
      {
        id: "fabricator",
        title: "Fabricator",
        description:
          "Builds parts per drawings, maintains weld/cut quality, preps shipments.",
      },
      {
        id: "warehouse-mgr",
        title: "Warehouse Mgr.",
        description:
          "Receives and inspects materials, tracks inventory, issues tools and consumables.",
      },
    ],
  },
];

const PERSONA_ENV_LABEL: Record<JtbdPersonaId, string> = {
  "owner-execs": "Office",
  "operations-mgr": "Office",
  "project-manager": "Office",
  "project-engineer": "Office",
  scheduler: "Office",
  "purchasing-agent": "Office",
  superintendent: "Field",
  foreman: "Field",
  "field-technician": "Field",
  "safety-manager": "Field",
  "quality-manager": "Field",
  "production-mgr": "WH / Shop",
  fabricator: "WH / Shop",
  "warehouse-mgr": "WH / Shop",
};

const PERSONA_TITLE: Record<JtbdPersonaId, string> = Object.fromEntries(
  ENVIRONMENTS.flatMap((e) => e.personas).map((p) => [p.id, p.title])
) as Record<JtbdPersonaId, string>;

/** JTBD table — crisp copy; optional widgetAnchor ties a row to WorkCenter widget bets. */
type JtbdTableRow = {
  personaId: JtbdPersonaId;
  whereSpendTime: string;
  jtbd: string;
  whyImportant: string;
  howToday: string;
  painPoints: string;
  /** Short label when this row informed a shipped / planned widget. */
  widgetAnchor?: string;
};

/** Five highlights pulled into WorkCenter widgets (doc hub, schedule, cost, field, procurement). */
const WIDGET_HIGHLIGHTS = [
  "Documentation Hub — one live drawing set",
  "Lookahead ribbon — constraint + truth in one lane",
  "RFI → cost trace — same thread, no re-key",
  "Field install pulse — pocket status for supers / foremen",
  "PO → receipt bridge — kill triple-entry",
] as const;

const JTBD_ROWS: JtbdTableRow[] = [
  {
    personaId: "owner-execs",
    whereSpendTime: "Office + site walks — portfolio and client reviews.",
    jtbd: "One read on margin, risk, and schedule across jobs.",
    whyImportant: "Surprises hit bond, trust, and repeat work.",
    howToday: "PM roll-ups, finance exports, slides, long email chains.",
    painPoints: "Same KPI three ways; field and cost never one story.",
  },
  {
    personaId: "operations-mgr",
    whereSpendTime: "War rooms, yards, staffing boards — office + yard.",
    jtbd: "Move crews, gear, and float before one job starves others.",
    whyImportant: "Idle crews and remobilize burn margin fastest.",
    howToday: "Sheets, whiteboards, phone bridges, tribal memory.",
    painPoints: "No live float picture; calls trail reality.",
  },
  {
    personaId: "project-manager",
    whereSpendTime: "Trailer + office — OAC, cost, subs, RFIs, GC.",
    jtbd: "Keep scope, cost, and dates aligned under trade pressure.",
    whyImportant: "Small drift becomes rework, claims, GC heat.",
    howToday: "Portal tasks, email RFIs, ERP lines, exports to field.",
    painPoints: "Re-key; RFIs and dollars live in different threads.",
    widgetAnchor: "RFI → cost",
  },
  {
    personaId: "project-engineer",
    whereSpendTime: "Doc control, submittals, dailies — mostly office.",
    jtbd: "Stop production on the wrong set or missed RFI.",
    whyImportant: "Wrong revision kills margin on a good bid.",
    howToday: "Transmittals, PDFs, email links, duplicate checklists.",
    painPoints: "“Which PDF is live?” asked all day.",
    widgetAnchor: "Doc hub",
  },
  {
    personaId: "scheduler",
    whereSpendTime: "Lookahead windows, logs, huddles — office + field calls.",
    jtbd: "Truthful critical path + lookahead supers can run.",
    whyImportant: "Optimism hides stacking until it hits the deck.",
    howToday: "P6/Project exports, Excel lookaheads, screenshots in decks.",
    painPoints: "Progress in five pockets; half the morning is merge.",
    widgetAnchor: "Lookahead",
  },
  {
    personaId: "purchasing-agent",
    whereSpendTime: "ERP POs, vendors, docks, expedites — office + dock.",
    jtbd: "Buy-to-install loop closed — no “on the way” fiction.",
    whyImportant: "Wrong SKU / stockout burns days, not hours.",
    howToday: "ERP POs, portals, email expedites, warehouse calls.",
    painPoints: "Triple entry; lead time arrives after the crew planned.",
    widgetAnchor: "PO bridge",
  },
  {
    personaId: "superintendent",
    whereSpendTime: "Huddles, lanes, GC walks, punch — mostly field.",
    jtbd: "Today’s plan → installed work, no idle, no surprise deps.",
    whyImportant: "Field is where pay apps and back charges are decided.",
    howToday: "Paper lookahead, texts, whiteboard, photos in chat.",
    painPoints: "Office updates after the crew committed; human router.",
    widgetAnchor: "Field pulse",
  },
  {
    personaId: "foreman",
    whereSpendTime: "Crew front, lifts, laydown, cut lists — field.",
    jtbd: "Next task clear: safe, permitted, material ready.",
    whyImportant: "Minutes lost weekly erase estimate margin.",
    howToday: "Radio, tickets, verbal handoffs, phone markups.",
    painPoints: "No single GC–warehouse–crew thread; repeat yourself.",
  },
  {
    personaId: "field-technician",
    whereSpendTime: "Install bays, lifts, racks, time clocks — floor.",
    jtbd: "Build to spec; flag variance before rework.",
    whyImportant: "Early catch beats tear-out after QA.",
    howToday: "Cut sheets, phone PDFs, SMS to super.",
    painPoints: "Install-ready proof weak; T&M scattered in apps.",
  },
  {
    personaId: "safety-manager",
    whereSpendTime: "Walks, orientations, incidents, audits — field + trailer.",
    jtbd: "Prove compliance; kill repeat hazards before recordables.",
    whyImportant: "Stops reset schedule and client confidence overnight.",
    howToday: "Paper JHAs, scans, forms, photos in drives.",
    painPoints: "Actions in email; no one safety pulse at shift start.",
  },
  {
    personaId: "quality-manager",
    whereSpendTime: "ITP walks, holds, turnover, GC punch — field.",
    jtbd: "Catch defects cheap; close loops with a defensible record.",
    whyImportant: "Late QA is the priciest hidden line in the buffer.",
    howToday: "Paper lists, Bluebeam, punch trackers off-schedule.",
    painPoints: "QA status doesn’t move slack; rework hides in DMs.",
  },
  {
    personaId: "production-mgr",
    whereSpendTime: "Shop floor, WIP boards, QC, load-out — WH.",
    jtbd: "Fab sequence matches crane window and laydown.",
    whyImportant: "Early fab steals laydown; late fab kills tie-in weekend.",
    howToday: "Whiteboard WIP, saw/press plan, ERP shop orders, calls.",
    painPoints: "Field changes faster than shop hears; scrap on late rev.",
  },
  {
    personaId: "fabricator",
    whereSpendTime: "Weld/cut cells, staging, bay — WH floor.",
    jtbd: "Build right rev; ship traceable, ready-to-hang assemblies.",
    whyImportant: "Wrong parts shipped cost field days.",
    howToday: "Travelers, bench redlines, QC stamps, ad-hoc photos.",
    painPoints: "Rev notices in email; traveler ≠ site set.",
  },
  {
    personaId: "warehouse-mgr",
    whereSpendTime: "Dock, racks, crib, issue window — WH.",
    jtbd: "What field asked for is what left — on time, labeled, complete.",
    whyImportant: "Wrong lot stops work quietly until someone notices.",
    howToday: "Sheets, occasional scans, clipboards, texts to supers.",
    painPoints: "Picks vs PO vs install order misaligned; trust by eyeball.",
  },
];

const TABLE_HEADERS = [
  "Persona · where",
  "JTBD",
  "Why it matters",
  "How (today)",
  "Pain / tax",
] as const;

export function JTBDMap() {
  const [selectedId, setSelectedId] = useState<JtbdPersonaId | null>(null);

  const clearSelection = useCallback(() => setSelectedId(null), []);

  const togglePersona = useCallback((id: JtbdPersonaId) => {
    setSelectedId((cur) => (cur === id ? null : id));
  }, []);

  const visibleRows = useMemo(() => {
    if (!selectedId) return JTBD_ROWS;
    return JTBD_ROWS.filter((r) => r.personaId === selectedId);
  }, [selectedId]);

  return (
    <div className="mt-12 md:mt-16">
      {/* Title area */}
      <header className="max-w-4xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          Project map
        </p>
        <h3 className="font-display mt-4 text-[clamp(1.75rem,3.2vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
          Project Delivery Personas &amp; JTBD
        </h3>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          The people collaborating to make it all happen...
        </p>
      </header>

      {/* Persona map — lanes scroll inside max height so the block fits one viewport */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[0_32px_80px_-40px_rgba(12,12,13,0.18)]">
        <div className="dot-grid relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper via-transparent to-canvas/80"
          />
          <div className="relative flex max-h-[min(640px,calc(100dvh-9.5rem))] flex-col p-4 sm:p-5 md:p-6">
            <div className="shrink-0 flex flex-wrap items-end justify-between gap-3 border-b border-ink/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Delivery map
                </p>
                <p className="mt-1.5 max-w-2xl font-mono text-[10px] uppercase leading-snug tracking-[0.18em] text-ink-soft sm:text-[11px]">
                  Self-Perform GC&apos;s &amp; Specialty Subcontractors
                </p>
              </div>
              <p className="numeric text-[10px] tabular-nums text-muted sm:text-[11px]">
                <span className="text-ink">03</span>
                <span className="mx-1.5 text-line">/</span>
                lanes
              </p>
            </div>

            <div className="mt-4 min-h-0 flex-1 overflow-y-auto overflow-x-hidden pr-1 [scrollbar-gutter:stable]">
              <div className="flex flex-col">
                {ENVIRONMENTS.map((env, idx) => (
                  <EnvironmentBlock
                    key={env.id}
                    env={env}
                    laneIndex={idx + 1}
                    selectedId={selectedId}
                    onSelectPersona={togglePersona}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* JTBD analysis inset */}
      <div className="mt-10 md:mt-12">
        <div className="rounded-2xl border border-ink/10 bg-paper p-5 sm:p-7 md:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Personas &amp; JTBD Analysis
          </p>
          <h4 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-ink md:text-2xl">
            Jobs to Be Done
          </h4>
          <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-ink-soft md:text-[14px]">
            Short JTBD readouts — where they live, the job, why it matters, today’s hacks, and the tax we remove.
          </p>

          <div className="mt-6 rounded-xl border border-accent/20 bg-accent/[0.06] px-4 py-4 sm:px-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted">
              Widget anchors — five bets from this matrix
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {WIDGET_HIGHLIGHTS.map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-accent/25 bg-paper/90 px-3 py-1.5 text-[10px] font-medium uppercase leading-snug tracking-[0.12em] text-ink-soft"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
            {selectedId ? (
              <>
                <p className="m-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Filter: <span className="text-ink-soft">{PERSONA_TITLE[selectedId]}</span>
                </p>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="rounded-full border border-ink/15 bg-canvas px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                >
                  Show all
                </button>
              </>
            ) : (
              <p className="m-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Tap a persona card above to isolate their row.
              </p>
            )}
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-ink/10 bg-canvas">
            <table className="min-w-[52rem] w-full border-collapse text-left text-[12.5px] leading-snug md:min-w-0 md:text-[13px]">
              <thead>
                <tr className="border-b border-ink/10 bg-paper font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {TABLE_HEADERS.map((h) => (
                    <th key={h} className="whitespace-normal px-3 py-3 font-medium md:px-4 md:py-3.5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr
                    key={row.personaId}
                    className={clsx(
                      "border-b border-ink/10 bg-paper last:border-b-0 transition-colors",
                      row.widgetAnchor && "bg-accent/[0.03]"
                    )}
                  >
                    <td
                      className={clsx(
                        "relative max-w-[13rem] px-3 py-2.5 md:max-w-none md:px-4 md:py-3",
                        row.widgetAnchor && "border-l-2 border-l-accent pl-[calc(0.75rem-2px)] md:pl-[calc(1rem-2px)]"
                      )}
                    >
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-ink">{PERSONA_TITLE[row.personaId]}</span>
                        {row.widgetAnchor ? (
                          <span className="rounded-full border border-accent/30 bg-accent/[0.1] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-accent-strong">
                            {row.widgetAnchor}
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-1 block text-[11.5px] leading-relaxed text-ink-soft md:text-[12.5px]">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                          {PERSONA_ENV_LABEL[row.personaId]}
                        </span>
                        <span className="mt-1 block font-normal text-muted">
                          {row.whereSpendTime}
                        </span>
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-ink-soft md:px-4 md:py-3">{row.jtbd}</td>
                    <td className="px-3 py-2.5 text-ink-soft md:px-4 md:py-3">{row.whyImportant}</td>
                    <td className="px-3 py-2.5 text-ink-soft md:px-4 md:py-3">{row.howToday}</td>
                    <td className="px-3 py-2.5 text-ink-soft md:px-4 md:py-3">{row.painPoints}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function EnvironmentBlock({
  env,
  laneIndex,
  selectedId,
  onSelectPersona,
}: {
  env: EnvRow;
  laneIndex: number;
  selectedId: JtbdPersonaId | null;
  onSelectPersona: (id: JtbdPersonaId) => void;
}) {
  const Icon =
    env.id === "office" ? Building2 : env.id === "field" ? HardHat : Warehouse;

  const officePrimary =
    env.id === "office" ? env.personas.slice(0, -1) : env.personas;
  const officeAnchor =
    env.id === "office" ? env.personas[env.personas.length - 1] : null;

  return (
    <div
      className={clsx(
        "grid grid-cols-12 gap-x-4 gap-y-5 py-5 md:gap-x-6 md:py-5",
        laneIndex < 3 && "border-b border-ink/10"
      )}
    >
      <div className="col-span-12 lg:col-span-3 lg:pr-2">
        <div className="lg:sticky lg:top-1">
          <div className="flex gap-3">
            <div
              className="flex w-10 shrink-0 flex-col items-center border-l border-ink/15 pl-3 md:w-11"
              aria-hidden
            >
              <span className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none tracking-[-0.05em] text-ink/12">
                {String(laneIndex).padStart(2, "0")}
              </span>
              <span className="mt-3 h-8 w-px bg-gradient-to-b from-accent/50 to-transparent md:h-10" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink">
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                </span>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted sm:text-[10px]">
                  {env.label}
                </p>
              </div>
              <p className="mt-2 text-[12.5px] leading-snug text-ink-soft md:text-[13px]">
                {env.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-9">
        {env.id === "office" ? (
          <div className="flex flex-col gap-2">
            <ul className="grid grid-cols-1 auto-rows-fr items-stretch gap-2 sm:grid-cols-2 sm:gap-2.5 xl:grid-cols-5">
              {officePrimary.map((p) => (
                <li key={p.id} className="flex min-h-0">
                  <PersonaPickCard
                    persona={p}
                    isSelected={selectedId === p.id}
                    onSelect={() => onSelectPersona(p.id)}
                    layout="compact"
                  />
                </li>
              ))}
            </ul>
            {officeAnchor ? (
              <div className="mt-0.5">
                <PersonaPickCard
                  persona={officeAnchor}
                  isSelected={selectedId === officeAnchor.id}
                  onSelect={() => onSelectPersona(officeAnchor.id)}
                  layout="wide"
                />
              </div>
            ) : null}
          </div>
        ) : env.id === "field" ? (
          <ul className="grid grid-cols-1 auto-rows-fr items-stretch gap-2 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-3 xl:grid-cols-5">
            {env.personas.map((p) => (
              <li key={p.id} className="flex min-h-0">
                <PersonaPickCard
                  persona={p}
                  isSelected={selectedId === p.id}
                  onSelect={() => onSelectPersona(p.id)}
                  layout="compact"
                />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid grid-cols-1 auto-rows-fr items-stretch gap-2 md:grid-cols-3 md:gap-2.5">
            {env.personas.map((p) => (
              <li key={p.id} className="flex min-h-0">
                <PersonaPickCard
                  persona={p}
                  isSelected={selectedId === p.id}
                  onSelect={() => onSelectPersona(p.id)}
                  layout="compact"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function PersonaPickCard({
  persona,
  isSelected,
  onSelect,
  layout,
}: {
  persona: PersonaCard;
  isSelected: boolean;
  onSelect: () => void;
  layout: "compact" | "wide";
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={clsx(
        "group relative w-full overflow-hidden rounded-xl border bg-paper text-left outline-none transition-all duration-300",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        isSelected
          ? "border-accent/45 shadow-[0_12px_40px_-18px_rgba(0,99,163,0.35)]"
          : "border-ink/10 hover:-translate-y-0.5 hover:border-ink/18 hover:shadow-[0_14px_36px_-22px_rgba(12,12,13,0.2)]",
        layout === "wide" &&
          "flex min-h-[4.75rem] flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-4",
        layout === "compact" && "flex h-full min-h-0 flex-col p-3 sm:p-3.5"
      )}
    >
      <span
        aria-hidden
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          isSelected && "via-accent/40 opacity-100"
        )}
      />
      <div className={clsx("min-w-0", layout === "wide" && "flex-1", layout === "compact" && "flex min-h-0 flex-1 flex-col")}>
        <span className="line-clamp-2 font-display text-[13px] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[14px]">
          {persona.title}
        </span>
        <span
          className={clsx(
            "mt-1.5 block text-[11px] leading-snug text-muted sm:text-[11.5px]",
            layout === "compact" && "line-clamp-4 flex-1 [overflow-wrap:anywhere]",
            layout === "wide" && "sm:line-clamp-2 sm:text-[12.5px]"
          )}
        >
          {persona.description}
        </span>
      </div>
      {layout === "wide" ? (
        <span className="shrink-0 font-mono text-[8px] uppercase leading-snug tracking-[0.2em] text-muted sm:max-w-[9rem] sm:text-right sm:text-[9px]">
          Procurement bridge to field &amp; warehouse
        </span>
      ) : null}
    </button>
  );
}

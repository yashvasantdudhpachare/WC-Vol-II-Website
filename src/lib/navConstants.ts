/** Section ids used for in-page nav + scroll spy (order = top-to-bottom on page). */
export const NAV_SPY_IDS = [
  "intro",
  "timeline",
  "research",
  "refinement",
  "delivery",
  "process",
  "faqs",
] as const;

export type NavSpyId = (typeof NAV_SPY_IDS)[number];

/** Pixels from viewport top: element `getBoundingClientRect().top` ≤ this ⇒ "passed" for spy. */
export function getSpyThresholdPx(): number {
  if (typeof document === "undefined") return 72;
  const nav = document.getElementById("site-nav");
  if (!nav) return 72;
  return Math.round(nav.getBoundingClientRect().height + 12);
}

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

export type AccordionItem = {
  q: string;
  a: ReactNode;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <div role="list" className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div role="listitem" key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors hover:text-ink-soft md:py-9"
              data-cursor-label={isOpen ? "Close" : "Open"}
            >
              <span className="h-display text-[clamp(1.5rem,3.2vw,2.4rem)] text-ink">
                {it.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors group-hover:border-ink"
                aria-hidden
              >
                <Plus className="h-5 w-5" strokeWidth={1.5} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0.01 : 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-6 pb-9 md:grid-cols-12 md:gap-10 md:pb-12">
                    <div className="md:col-span-2 md:col-start-1">
                      <span className="label">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="text-base leading-relaxed text-muted md:col-span-9 md:col-start-3 md:text-lg">
                      {it.a}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

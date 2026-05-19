import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  gap?: string;
};

/**
 * Infinite ticker. Duplicates content and animates translateX -50% in a loop.
 * Reduced-motion: static, fades to muted.
 */
export function Marquee({
  items,
  duration = 32,
  reverse = false,
  className,
  gap = "3.5rem",
}: MarqueeProps) {
  const reduce = useReducedMotion();

  const block = (
    <div className="flex shrink-0 items-center" style={{ gap }}>
      {items.map((node, i) => (
        <span
          key={i}
          className="flex shrink-0 items-center"
          style={{ gap }}
        >
          {node}
          <span
            aria-hidden
            className="inline-block h-2 w-2 shrink-0 rounded-full bg-ink/30"
          />
        </span>
      ))}
    </div>
  );

  if (reduce) {
    return (
      <div className={className}>
        <div className="flex items-center" style={{ gap }}>
          {block}
        </div>
      </div>
    );
  }

  return (
    <div className={className} aria-hidden>
      <motion.div
        className="flex"
        style={{ gap, willChange: "transform" }}
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {block}
        {block}
      </motion.div>
    </div>
  );
}

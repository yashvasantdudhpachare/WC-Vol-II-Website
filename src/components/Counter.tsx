import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

/**
 * Counter — animates from 0 to `to` when in viewport. If `to` is null
 * (e.g. "∞", "Daily"), renders the static label.
 */
export function Counter({
  to,
  label,
  suffix = "",
  duration = 1.6,
}: {
  to: number | string;
  label?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const value = useMotionValue(0);
  const rounded = useTransform(value, (v) => Math.round(v).toString());
  const reduce = useReducedMotion();
  const isNumeric = typeof to === "number";

  useEffect(() => {
    if (!isNumeric) return;
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      value.set(to as number);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const controls = animate(value, to as number, {
            duration,
            ease: [0.22, 1, 0.36, 1],
          });
          obs.disconnect();
          return () => controls.stop();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [isNumeric, to, duration, reduce, value]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      {isNumeric ? (
        <motion.span aria-label={`${to}${suffix}`}>{rounded}</motion.span>
      ) : (
        <span>{to}</span>
      )}
      {suffix ? <span>{suffix}</span> : null}
      {label ? <span className="sr-only"> {label}</span> : null}
    </span>
  );
}

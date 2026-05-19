import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Magnetic — wraps a child and slightly translates it toward the cursor.
 * Inner span gets a smaller counter-translation so text feels "pulled".
 */
export function Magnetic({
  children,
  className,
  strength = 0.28,
  innerStrength = 0.5,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  innerStrength?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xs = useSpring(x, { stiffness: 180, damping: 16, mass: 0.5 });
  const ys = useSpring(y, { stiffness: 180, damping: 16, mass: 0.5 });

  const ix = useMotionValue(0);
  const iy = useMotionValue(0);
  const ixs = useSpring(ix, { stiffness: 220, damping: 18, mass: 0.45 });
  const iys = useSpring(iy, { stiffness: 220, damping: 18, mass: 0.45 });

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: xs, y: ys }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * strength;
        const dy = (e.clientY - cy) * strength;
        x.set(dx);
        y.set(dy);
        ix.set(dx * innerStrength);
        iy.set(dy * innerStrength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        ix.set(0);
        iy.set(0);
      }}
    >
      <motion.span
        style={{ x: ixs, y: iys, display: "inline-block" }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}

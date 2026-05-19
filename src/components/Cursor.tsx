import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom cursor — small ink dot + larger ring that grows over interactive elements.
 * Disables itself on touch devices. Uses mix-blend-difference for free contrast.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const xs = useSpring(x, { stiffness: 800, damping: 38, mass: 0.45 });
  const ys = useSpring(y, { stiffness: 800, damping: 38, mass: 0.45 });

  const ringX = useSpring(x, { stiffness: 240, damping: 22, mass: 0.55 });
  const ringY = useSpring(y, { stiffness: 240, damping: 22, mass: 0.55 });

  useEffect(() => {
    const supportsHover =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches;
    if (!supportsHover) return;
    setEnabled(true);
    document.body.setAttribute("data-cursor", "on");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const hide = t.closest("[data-cursor-hide]") as HTMLElement | null;
      setHidden(!!hide);
      const interactive = t.closest(
        "a, button, [data-hover], input, textarea, select, [role='button']",
      ) as HTMLElement | null;
      setHovering(!!interactive);
      const lbl = interactive?.getAttribute("data-cursor-label");
      setLabel(lbl || null);
    };
    const onLeave = () => {
      x.set(-100);
      y.set(-100);
      setHovering(false);
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseleave", onLeave);
      document.body.removeAttribute("data-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          opacity: hidden ? 0 : 1,
          transition: "opacity 80ms linear",
        }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full border border-white/90"
          animate={{
            width: hovering ? (label ? 84 : 56) : 30,
            height: hovering ? (label ? 84 : 56) : 30,
            x: hovering ? (label ? -42 : -28) : -15,
            y: hovering ? (label ? -42 : -28) : -15,
            opacity: hovering ? 1 : 0.6,
          }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        >
          {label ? (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-medium uppercase tracking-[0.16em] text-white"
            >
              {label}
            </motion.span>
          ) : null}
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[201] mix-blend-difference"
        style={{
          x: xs,
          y: ys,
          opacity: hidden ? 0 : 1,
          transition: "opacity 80ms linear",
        }}
      >
        <motion.div
          className="rounded-full bg-white"
          animate={{
            width: hovering ? 0 : 6,
            height: hovering ? 0 : 6,
            x: hovering ? 0 : -3,
            y: hovering ? 0 : -3,
            opacity: hovering ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </motion.div>
    </>
  );
}

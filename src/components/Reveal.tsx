import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * RevealWords — splits a string into per-word masked spans that translate up
 * when the wrapping element enters the viewport.
 *
 * Uses `useInView` (more reliable than declarative `whileInView`).
 */
export function RevealWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  duration = 0.85,
  once = true,
  as,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
  as?: "span" | "div" | "h1" | "h2" | "h3" | "h4" | "p";
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, amount: 0.15 });
  const tokens = text.split(/(\s+)/);

  const content = tokens.map((w, i) => {
    if (/^\s+$/.test(w)) return <span key={i}>{w}</span>;
    const wordIdx = Math.floor(i / 2);
    return (
      <span
        key={i}
        className="reveal-mask"
        style={{ paddingBottom: "0.08em" }}
      >
        <motion.span
          className="inline-block"
          initial={{ y: reduce ? 0 : "110%" }}
          animate={inView ? { y: 0 } : { y: reduce ? 0 : "110%" }}
          transition={{
            duration: reduce ? 0.01 : duration,
            delay: reduce ? 0 : delay + wordIdx * stagger,
            ease: EASE,
          }}
        >
          {w}
        </motion.span>
      </span>
    );
  });

  if (as === "div")
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>} className={className}>
        {content}
      </div>
    );
  if (as === "h1")
    return (
      <h1
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className={className}
      >
        {content}
      </h1>
    );
  if (as === "h2")
    return (
      <h2
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className={className}
      >
        {content}
      </h2>
    );
  if (as === "h3")
    return (
      <h3
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className={className}
      >
        {content}
      </h3>
    );
  if (as === "h4")
    return (
      <h4
        ref={ref as React.RefObject<HTMLHeadingElement>}
        className={className}
      >
        {content}
      </h4>
    );
  if (as === "p")
    return (
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className={className}
      >
        {content}
      </p>
    );
  return (
    <span ref={ref as React.RefObject<HTMLSpanElement>} className={className}>
      {content}
    </span>
  );
}

/** Fade + slight rise — for paragraphs / meta lines. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 18,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, amount: 0.15 });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      animate={
        inView ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : y }
      }
      transition={{
        duration: reduce ? 0.01 : 0.75,
        delay: reduce ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

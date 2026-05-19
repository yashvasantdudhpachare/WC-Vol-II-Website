import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Marquee } from "../components/Marquee";
import { RevealWords, Reveal } from "../components/Reveal";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  const marqueeItems = [
    <span key="r" className="h-display text-[clamp(2.5rem,8vw,6rem)] text-ink">Research</span>,
    <span key="re" className="h-display text-[clamp(2.5rem,8vw,6rem)] italic text-muted">Refinement</span>,
    <span key="d" className="h-display text-[clamp(2.5rem,8vw,6rem)] text-ink">Delivery</span>,
    <span key="r2" className="h-display text-[clamp(2.5rem,8vw,6rem)] italic text-muted">Repeat</span>,
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-canvas pt-[calc(var(--nav-h)+1rem)] pb-16 md:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.5]" aria-hidden />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-[20vh] h-[60vh] w-[60vh] rounded-full opacity-50 blur-3xl"
        style={{ y: y1 }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklch, var(--color-accent) 30%, transparent), transparent)",
          }}
        />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="relative">
        <div className="relative overflow-hidden border-b border-ink/10 bg-canvas/60 py-5 md:py-7">
          <Marquee items={marqueeItems} duration={28} gap="4rem" />
        </div>

        <div className="mx-auto grid max-w-[100rem] grid-cols-12 gap-y-10 px-5 pt-12 sm:px-8 md:pt-16 lg:px-12">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                intern · n., ɪntəːn
              </p>
              <p className="mt-3 max-w-sm text-[15px] italic leading-relaxed text-muted">
                (noun) a student who works in order to gain practical experience.
                Five months in, and this is Volume II.
              </p>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <Reveal delay={0.1}>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-muted md:justify-end">
                <span className="inline-block h-px w-8 bg-ink/30" />
                <span>Yash Vasant Dudhpachare</span>
              </div>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-soft md:text-right md:ml-auto">
                UX / UI designer. Internship at Trimble Buildings — Volume II.
                One single hub for AECO: <span className="italic">WorkCenter 2.0</span>.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="relative mt-10 md:mt-14">
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-1.5 sm:w-2 md:w-2.5"
            style={{ background: "var(--color-highlight)" }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-1.5 sm:w-2 md:w-2.5"
            style={{ background: "var(--color-highlight)" }}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.55] mix-blend-multiply"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0 0.05 0 0 0 0.42 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0) 75%)",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 35%, rgba(0,0,0,0) 75%)",
            }}
          />

          <div className="relative mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
            <h1
              className="h-display text-ink"
              style={{
                fontSize: "clamp(3rem, 11.5vw, 10rem)",
                lineHeight: 0.95,
              }}
            >
              <RevealWords
                text="Designing"
                className="block"
                duration={0.85}
              />
              <span className="block whitespace-nowrap">
                <RevealWords
                  text="WorkCenter 2.0."
                  delay={0.18}
                  duration={0.85}
                />
              </span>
            </h1>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-[100rem] grid-cols-12 items-end gap-y-10 px-5 sm:px-8 md:mt-16 lg:px-12">
          <div className="col-span-12 md:col-span-5">
            <Reveal delay={0.4}>
              <p className="text-[clamp(1.1rem,1.6vw,1.4rem)] leading-snug text-ink">
                A scrollable pitch — not a deck. Volume II — fragmented
                Trimble products folded into one interface for Construction
                Managers, Self-Performing crews and Project Managers.
              </p>
            </Reveal>
          </div>

          <div className="col-span-12 flex flex-wrap items-end justify-between gap-8 md:col-span-6 md:col-start-7">
            <Reveal delay={0.5}>
              <div className="flex flex-wrap gap-x-12 gap-y-6">
                {[
                  { v: "19", l: "Weeks" },
                  { v: "6", l: "Dashboards" },
                  { v: "8", l: "Widgets" },
                  { v: "100%", l: "AECO" },
                ].map((it) => (
                  <div key={it.l}>
                    <div className="numeric text-[clamp(2.4rem,4vw,3.5rem)] text-ink">
                      {it.v}
                    </div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted">
                      {it.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.6}>
              <a
                href="#intro"
                className="group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-ink"
                data-cursor-label="Scroll"
              >
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors group-hover:border-ink">
                  <motion.span
                    aria-hidden
                    animate={
                      reduce
                        ? undefined
                        : { y: ["-6px", "6px", "-6px"] }
                    }
                    transition={{
                      duration: 2.4,
                      ease: "easeInOut",
                      repeat: Infinity,
                    }}
                  >
                    <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
                  </motion.span>
                </span>
                Scroll
              </a>
            </Reveal>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

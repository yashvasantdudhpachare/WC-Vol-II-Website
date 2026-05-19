import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal, RevealWords } from "../components/Reveal";

const IMAGE_SRC = "/aeco/aeco-information-architecture.png";

const LENS_SIZE = 96;
const ZOOM = 2.4;

const reads: Array<{ accent: string; body: string }> = [
  { accent: "Shared widgets", body: "over duplicate screens." },
  { accent: "Persona handoffs", body: "turn visible — estimate → schedule → billing." },
  { accent: "Forty fragments", body: "begin to feel like one hub." },
];

export function AECOMap() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [imgBox, setImgBox] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const [supportsHover, setSupportsHover] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupportsHover(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const measure = useCallback(() => {
    const img = imgRef.current;
    const card = img?.parentElement;
    if (!img || !card) return;
    const ir = img.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    const nW = img.naturalWidth || 1;
    const nH = img.naturalHeight || 1;

    const cs = window.getComputedStyle(img);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const padT = parseFloat(cs.paddingTop) || 0;
    const padB = parseFloat(cs.paddingBottom) || 0;

    const contentW = Math.max(0, ir.width - padL - padR);
    const contentH = Math.max(0, ir.height - padT - padB);
    if (contentW === 0 || contentH === 0) return;

    const containerAR = contentW / contentH;
    const imageAR = nW / nH;

    let renderedW: number;
    let renderedH: number;
    if (imageAR > containerAR) {
      renderedW = contentW;
      renderedH = contentW / imageAR;
    } else {
      renderedH = contentH;
      renderedW = contentH * imageAR;
    }

    const offsetX = padL + (contentW - renderedW) / 2;
    const offsetY = padT + (contentH - renderedH) / 2;

    setImgBox({
      x: ir.left - cr.left + offsetX,
      y: ir.top - cr.top + offsetY,
      w: renderedW,
      h: renderedH,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const cr = card.getBoundingClientRect();
    const xInCard = e.clientX - cr.left;
    const yInCard = e.clientY - cr.top;
    setPos({ x: xInCard, y: yInCard });

    const xInImg = xInCard - imgBox.x;
    const yInImg = yInCard - imgBox.y;
    const inside =
      xInImg >= 0 && yInImg >= 0 && xInImg <= imgBox.w && yInImg <= imgBox.h;
    setActive(inside);
  };

  const lensVisible = supportsHover && !reduce && active && imgBox.w > 0;

  const xInImg = pos.x - imgBox.x;
  const yInImg = pos.y - imgBox.y;

  return (
    <section
      id="aeco-map"
      aria-label="AECO Information Architecture"
      className="relative overflow-hidden bg-canvas py-10 md:py-14"
    >
      <div className="mx-auto max-w-[100rem] px-5 sm:px-8 lg:px-12">
        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-y-4 border-t border-ink/10 pt-8 md:mt-16 md:pt-12">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span aria-hidden className="mr-2 text-ink">§</span>
              The map &nbsp;·&nbsp;{" "}
              <span className="text-ink">Fig. 01</span>
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              Designed by{" "}
              <span className="text-ink">Neil Cadsawan</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-12 md:mt-16 lg:gap-x-12 xl:gap-x-16">
          <div className="col-span-12 lg:col-span-8">
            <Reveal>
              <figure className="relative">
                <div
                  data-cursor-hide
                  onMouseEnter={() => {
                    measure();
                    setActive(true);
                  }}
                  onMouseLeave={() => setActive(false)}
                  onMouseMove={onMove}
                  style={{ cursor: lensVisible ? "none" : "default" }}
                  className="relative flex h-[58vh] min-h-[420px] items-center justify-center overflow-hidden rounded-3xl border border-ink/8 bg-paper sm:h-[64vh] lg:h-[72vh]"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-6 top-0 z-10 h-px"
                    style={{ background: "var(--color-highlight)" }}
                  />

                  <img
                    ref={imgRef}
                    src={IMAGE_SRC}
                    alt="AECO Information Architecture — radial map of the modules that connect to WorkCenter."
                    className="block h-full w-full select-none object-contain p-5 sm:p-8 md:p-12"
                    draggable={false}
                    onLoad={measure}
                  />

                  <AnimatePresence>
                    {lensVisible ? (
                      <motion.span
                        key="lens"
                        aria-hidden
                        initial={{ opacity: 0, scale: 0.86 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.86 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                          mass: 0.5,
                        }}
                        className="pointer-events-none absolute z-20 rounded-full"
                        style={{
                          width: LENS_SIZE,
                          height: LENS_SIZE,
                          left: pos.x - LENS_SIZE / 2,
                          top: pos.y - LENS_SIZE / 2,
                          backgroundColor: "var(--color-paper)",
                          backgroundImage: `url(${IMAGE_SRC})`,
                          backgroundRepeat: "no-repeat",
                          backgroundSize: `${imgBox.w * ZOOM}px ${
                            imgBox.h * ZOOM
                          }px`,
                          backgroundPosition: `${
                            -xInImg * ZOOM + LENS_SIZE / 2
                          }px ${-yInImg * ZOOM + LENS_SIZE / 2}px`,
                          boxShadow: [
                            "inset 0 8px 18px rgba(255,255,255,0.55)",
                            "inset 0 -8px 20px rgba(12,12,13,0.18)",
                            "inset 8px 0 16px rgba(255,255,255,0.22)",
                            "inset -8px 0 16px rgba(12,12,13,0.10)",
                            "inset 0 0 22px rgba(255,255,255,0.18)",
                            "0 14px 36px -12px rgba(12,12,13,0.40)",
                            "0 28px 60px -22px rgba(12,12,13,0.28)",
                          ].join(", "),
                        }}
                      >
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle at 28% 22%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 18%, rgba(255,255,255,0) 36%)",
                            mixBlendMode: "screen",
                          }}
                        />

                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle at 75% 88%, rgba(12,12,13,0.12) 0%, rgba(12,12,13,0) 30%)",
                          }}
                        />

                        <span
                          aria-hidden
                          className="pointer-events-none absolute"
                          style={{
                            top: "6%",
                            left: "22%",
                            width: "44%",
                            height: "22%",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 100%)",
                            filter: "blur(2px)",
                          }}
                        />

                        <span
                          aria-hidden
                          className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                          style={{
                            background: "rgba(12,12,13,0.55)",
                            boxShadow:
                              "0 0 0 1.5px rgba(255,255,255,0.85), 0 0 0 2.5px rgba(12,12,13,0.25)",
                          }}
                        />
                      </motion.span>
                    ) : null}
                  </AnimatePresence>

                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-canvas/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted backdrop-blur"
                  >
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink" />
                    AECO · IA Map
                  </span>

                  <motion.span
                    aria-hidden
                    animate={{ opacity: active ? 0 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted"
                  >
                    <span aria-hidden className="text-ink">⊕</span> Hover to
                    magnify
                  </motion.span>
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:self-center">
            <Reveal>
              <p className="label">The reading</p>
              <h2 className="h-display mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] text-ink">
                <RevealWords text="The" className="block" />
                <span className="inline-block">
                  <RevealWords
                    text="map."
                    className="relative inline-block"
                    delay={0.08}
                  />
                </span>
              </h2>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-soft md:text-[16px]">
                What made WorkCenter 2.0 designable — the brief behind the
                brief.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 grid grid-cols-2 items-end gap-x-8 border-t border-ink/10 pt-8">
                <div>
                  <div className="numeric text-[clamp(2.75rem,4.6vw,4rem)] leading-none text-ink">
                    10
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted">
                    Domain
                    <br />
                    groups
                  </p>
                </div>
                <div>
                  <div className="numeric text-[clamp(2.75rem,4.6vw,4rem)] leading-none text-ink">
                    40+
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-muted">
                    Modules
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-10 border-t border-ink/10 pt-8">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                  What I read in it
                </p>
              </Reveal>
              <ol className="mt-6 space-y-5">
                {reads.map((r, i) => (
                  <li key={r.accent}>
                    <Reveal delay={0.05 + i * 0.05}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[14px] leading-relaxed text-ink md:text-[15px]">
                          <span className="font-medium text-ink">
                            {r.accent}
                          </span>{" "}
                          <span className="text-ink-soft">{r.body}</span>
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-baseline justify-between gap-y-3 border-b border-ink/10 pb-6 md:mt-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="text-ink">Fig. 01</span> &nbsp;·&nbsp; Source:
              WorkCenter PRD &nbsp;·&nbsp; v2.0
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href="#research"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
              data-cursor-label="Continue"
            >
              Continue
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

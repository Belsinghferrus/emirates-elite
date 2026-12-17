"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";

const FLOATS = [
  { pos: "top-[8%] start-[5%] w-[14vw] max-w-56", speed: 60 },
  { pos: "top-[14%] end-[6%] w-[11vw] max-w-44", speed: -40 },
  { pos: "bottom-[8%] start-[14%] w-[10vw] max-w-40", speed: -70 },
  { pos: "bottom-[12%] end-[11%] w-[13vw] max-w-52", speed: 50 },
];

export default function QuoteCarousel({ eyebrow, by, quotes = [], labels, floats = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const section = useRef(null);

  // Auto-advance, paused on hover or focus
  useEffect(() => {
    if (paused || quotes.length < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % quotes.length), 6500);
    return () => clearTimeout(id);
  }, [index, paused, quotes.length]);

  const go = (dir) => setIndex((i) => (i + dir + quotes.length) % quotes.length);

  // Floating images drift at different speeds
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 48rem) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".q-float").forEach((el) => {
          const s = Number(el.dataset.speed);
          gsap.fromTo(
            el,
            { y: -s },
            { y: s, ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
    },
    { scope: section }
  );

  return (
    <section
      ref={section}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="band relative grid min-h-[72svh] place-items-center overflow-hidden bg-ink text-center lg:min-h-svh"
    >
      {/* Floating images (tablet and up) */}
      {FLOATS.map((f, i) => (
        <div
          key={i}
          data-speed={f.speed}
          className={`q-float absolute hidden aspect-[3/4] overflow-hidden opacity-80 md:block ${f.pos}`}
          style={{ clipPath: "inset(0 round 9999px 9999px 0 0)" }}
        >
          <Media {...(floats[i] || {})} sizes="15vw" />
        </div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <p className="kicker mb-8 text-paper/60 lg:mb-10">{eyebrow}</p>

        <div aria-live="polite" className="relative min-h-[12rem] sm:min-h-[10rem] lg:min-h-[13rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.1, 1] }}
            >
              <p className="mx-auto max-w-[24ch] font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.18]">
                {quotes[index]}
              </p>
              <footer className="mt-6 text-sm text-paper/50">{by}</footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-6 lg:mt-14">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels?.prev}
            className="grid h-12 w-12 place-items-center rounded-full border border-paper/30 transition-colors hover:bg-paper hover:text-ink"
          >
            <ArrowIcon className="h-4 w-4 -scale-x-100 rtl:scale-x-100" />
          </button>
          <div className="flex gap-2">
            {quotes.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${i + 1} / ${quotes.length}`}
                aria-current={i === index}
                className="grid h-11 w-6 place-items-center"
              >
                <span className={`block h-px transition-all duration-500 ${i === index ? "w-6 bg-paper" : "w-3 bg-paper/35"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels?.next}
            className="grid h-12 w-12 place-items-center rounded-full border border-paper/30 transition-colors hover:bg-paper hover:text-ink"
          >
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
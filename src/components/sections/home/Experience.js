"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Media from "@/components/ui/Media";

// Placement per tile: phone (4 cols) / tablet (8) / desktop (12)
const TILES = [
  { cls: "col-span-3 md:col-span-5 lg:col-span-5 lg:col-start-1", ratio: "aspect-[4/5]", speed: 0 },
  { cls: "col-span-3 col-start-2 md:col-span-4 md:col-start-5 lg:col-span-4 lg:col-start-8 lg:mt-[18vh]", ratio: "aspect-[3/4]", speed: -70 },
  { cls: "col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-6 lg:mt-[4vh]", ratio: "aspect-[16/10]", speed: 40 },
  { cls: "col-span-2 md:col-span-4 lg:col-span-3 lg:col-start-1 lg:-mt-[24vh]", ratio: "aspect-[3/4]", speed: -40 },
  { cls: "col-span-2 mt-16 md:col-span-4 md:mt-24 lg:col-span-4 lg:col-start-8 lg:mt-[6vh]", ratio: "aspect-[4/5]", speed: 60 },
];

export default function Experience({ kicker, title, text, captions = [], media = [] }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".exp-tile").forEach((el) => {
          const s = Number(el.dataset.speed);
          if (!s) return;
          gsap.fromTo(
            el,
            { y: -s },
            { y: s, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="band overflow-hidden bg-paper text-ink">
      <div className="grid-site mb-[clamp(3rem,8vw,8rem)] items-end">
        <Reveal className="col-span-4 md:col-span-5 lg:col-span-6">
          <p className="kicker mb-5 text-muted">{kicker}</p>
          <h2 className="text-display">{title}</h2>
        </Reveal>
        <Reveal className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-lead text-muted">{text}</p>
        </Reveal>
      </div>

      <div className="grid-site grid-flow-row-dense gap-y-12 lg:gap-y-16">
        {TILES.map((tile, i) => (
          <figure key={i} data-speed={tile.speed} className={`exp-tile m-0 ${tile.cls}`}>
            <ImageReveal className={tile.ratio} delay={i * 0.05}>
              <div className="absolute inset-0">
                <Media {...(media[i] || {})} sizes="(min-width: 1024px) 40vw, 60vw" />
              </div>
            </ImageReveal>
            <figcaption className="eyebrow mt-4 text-[1.0625rem] text-muted lg:text-lg">{captions[i]}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
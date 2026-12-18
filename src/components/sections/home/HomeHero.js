"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import { introDelay } from "@/lib/intro";

export default function HomeHero({ eyebrow, lines = [], sub, actions, meta, scrollLabel, media = {} }) {
  const section = useRef(null);
  const visual = useRef(null);
  const content = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Settle-in on load
        gsap.fromTo(visual.current, { scale: 1.12 }, { scale: 1, duration: 2.6, ease: "expo.out", delay: introDelay()  });

        // Scroll away: content lifts and fades, image drifts down
        const st = { trigger: section.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(content.current, { yPercent: -14, autoAlpha: 0, ease: "none", scrollTrigger: st });
        gsap.to(visual.current, { yPercent: 14, ease: "none", scrollTrigger: st });
      });
    },
    { scope: section }
  );

  return (
    <section ref={section} className="relative isolate h-svh min-h-[36rem] overflow-hidden bg-ink">
      {/* Visual */}
      <div ref={visual} className="absolute inset-0 -z-20 will-change-transform">
        {media.video ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={media.src || undefined}
          >
            <source src={media.video} type="video/mp4" />
          </video>
        ) : (
          <Media {...media} sizes="100vw" priority />
        )}
      </div>

      {/* Shading */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/30 to-ink/20" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/70 via-ink/15 to-transparent rtl:bg-linear-to-l" />

      {/* Content */}
      <div ref={content} className="px-gutter absolute inset-x-0 bottom-0 pb-[clamp(2.5rem,7vh,5.5rem)]">
        <div className="grid-site items-end">
          <div className="col-span-4 md:col-span-7 lg:col-span-8">
            {eyebrow && (
              <Reveal y={16}>
                <p className="kicker mb-6 text-paper/70">{eyebrow}</p>
              </Reveal>
            )}
            <SplitLines lines={lines} className="text-hero measure-title" />
            {sub && (
              <Reveal delay={0.6} y={20}>
                <p className="text-lead measure mt-6 text-paper/80">{sub}</p>
              </Reveal>
            )}
            {actions && (
              <Reveal delay={0.8} y={20} className="mt-8 flex flex-col gap-3 sm:flex-row">
                {actions}
              </Reveal>
            )}
          </div>

          {/* Bottom row, end side (tablet and up) */}
          <Reveal delay={1} y={12} className="hidden md:col-span-1 md:flex md:flex-col md:items-end md:gap-5 lg:col-span-3 lg:col-start-10">
            {meta && <p className="kicker text-end text-paper/60">{meta}</p>}
            <div className="flex items-center gap-4">
              <span className="text-xs text-paper/50">{scrollLabel}</span>
              <span aria-hidden="true" className="scroll-cue relative h-14 w-px overflow-hidden bg-paper/25" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
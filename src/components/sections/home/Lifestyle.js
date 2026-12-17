"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "@/components/ui/Media";

export default function Lifestyle({ kicker, title, text, cta, items = [], media = [] }) {
  const section = useRef(null);
  const track = useRef(null);
  const progress = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const sign = document.documentElement.dir === "rtl" ? 1 : -1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track.current, { x: () => sign * distance(), ease: "none" }, 0).fromTo(
          progress.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );
      });
    },
    { scope: section }
  );

  const Intro = ({ className = "" }) => (
    <div className={className}>
      <p className="kicker mb-5 text-paper/55">{kicker}</p>
      <h2 className="text-display">{title}</h2>
      <p className="text-lead mt-6 text-paper/65">{text}</p>
      {cta && <div className="mt-8 lg:mt-10">{cta}</div>}
    </div>
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-ink text-paper">
      <div className="py-band lg:flex lg:h-svh lg:items-center lg:py-0">
        {/* Intro above the row on phones and tablets */}
        <Intro className="px-gutter mb-12 max-w-2xl lg:hidden" />

        <div
          ref={track}
          className="flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-[var(--gap)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] will-change-transform lg:snap-none lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {/* Intro as the first panel on desktop */}
          <Intro className="hidden w-[30vw] max-w-xl shrink-0 self-center pe-[4vw] lg:block" />

          {items.map((it, i) => (
            <article key={i} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[34%] lg:w-[23vw]">
              <div className="group relative aspect-[3/4] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-[1.2s] ease-lux group-hover:scale-105">
                  <Media {...(media[i] || {})} sizes="(min-width: 1024px) 23vw, 72vw" />
                </div>
              </div>
              <h3 className="mt-5 text-title">{it.title}</h3>
              <p className="mt-2 text-sm text-paper/60">{it.text}</p>
            </article>
          ))}

          {/* End spacer so the last card can reach the gutter */}
          <div aria-hidden="true" className="w-px shrink-0 lg:w-[calc(var(--gutter)-var(--gap))]" />
        </div>
      </div>

      {/* Progress line (desktop) */}
      <div className="absolute inset-x-[var(--gutter)] bottom-10 hidden h-px bg-paper/15 lg:block">
        <div ref={progress} className="h-full origin-left scale-x-0 bg-paper rtl:origin-right" />
      </div>
    </section>
  );
}
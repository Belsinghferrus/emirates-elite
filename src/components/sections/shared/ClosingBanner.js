"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";

export default function ClosingBanner({ title, action, media = {} }) {
  const section = useRef(null);
  const visual = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          visual.current,
          { scale: 1.25 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom bottom", scrub: true },
          }
        );
      });
    },
    { scope: section }
  );

  return (
    <section
      ref={section}
      className="relative isolate grid h-[80svh] min-h-[30rem] place-items-center overflow-hidden bg-ink px-gutter text-center text-paper"
    >
      <div ref={visual} className="absolute inset-0 -z-20 will-change-transform">
        <Media {...media} sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-ink/45" />

      <Reveal>
        <h2 className="mx-auto max-w-[18ch] text-[clamp(2rem,1.3rem+3vw,4.5rem)] leading-[1.08]">{title}</h2>
        {action && <div className="mt-10 flex justify-center">{action}</div>}
      </Reveal>
    </section>
  );
}
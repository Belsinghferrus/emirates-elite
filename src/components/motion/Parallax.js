"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Wrap an image: it drifts inside its frame as the page scrolls. */
export default function Parallax({ children, speed = 12, className = "" }) {
  const outer = useRef(null);
  const inner = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 63.98rem) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const s = ctx.conditions.desktop ? speed : speed * 0.45; // gentler on phones
          gsap.fromTo(
            inner.current,
            { yPercent: -s },
            {
              yPercent: s,
              ease: "none",
              scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        }
      );
    },
    { scope: outer }
  );

  return (
    <div ref={outer} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 inset-y-[-15%] will-change-transform">
        {children}
      </div>
    </div>
  );
}
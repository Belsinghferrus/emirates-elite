"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { introDelay } from "@/lib/intro";

export default function SplitLines({
  lines = [],
  as: Tag = "h1",
  className = "",
  delay = 0.2,
  stagger = 0.12,
  onScroll = false, // false = play on load (hero); true = play when scrolled into view
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".split-line", {
          yPercent: 110,
          duration: 1.3,
          ease: "expo.out",
          stagger,
          delay: onScroll ? delay : delay + introDelay(),
          scrollTrigger: onScroll ? { trigger: ref.current, start: "top 85%", once: true } : undefined,
        });
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <span className="split-line block">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
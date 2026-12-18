"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { introDelay } from "@/lib/intro";

/**
 * <Reveal>…</Reveal>                     fade and rise the block
 * <Reveal stagger={0.1}>…children</Reveal> animate direct children one after another
 */
export default function Reveal({
  as: Tag = "div",
  children,
  className = "",
  y = 40,
  delay = 0,
  duration = 1.1,
  stagger = 0,
  start = "top 88%",
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current;
        const targets = stagger ? el.children : el;
        gsap.from(targets, {
          y: window.innerWidth < 768 ? y * 0.6 : y, // shorter travel on phones
          autoAlpha: 0,
          duration,
          delay: delay + introDelay(),
          stagger,
          scrollTrigger: { trigger: el, start, once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
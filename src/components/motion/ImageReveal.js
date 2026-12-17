"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const ARCH = "round 9999px 9999px 0px 0px";

/** A curtain reveal from the bottom; arch={true} gives the arched frame. */
export default function ImageReveal({ children, arch = false, className = "", delay = 0 }) {
  const ref = useRef(null);
  const r = arch ? ` ${ARCH}` : "";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          delay,
        });
        tl.fromTo(
          ref.current,
          { clipPath: `inset(100% 0% 0% 0%${r})` },
          { clipPath: `inset(0% 0% 0% 0%${r})`, duration: 1.4, ease: "expo.out" }
        ).from(ref.current.firstElementChild, { scale: 1.15, duration: 1.8, ease: "expo.out" }, 0);
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={arch ? { clipPath: `inset(0% 0% 0% 0%${r})` } : undefined}
    >
      {children}
    </div>
  );
}
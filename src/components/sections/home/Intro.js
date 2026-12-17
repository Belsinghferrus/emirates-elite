"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Intro({ kicker, text = "", cta }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".intro-word",
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: { trigger: ref.current, start: "top 78%", end: "bottom 45%", scrub: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section className="band bg-paper text-ink">
      <div ref={ref} className="grid-site">
        <div className="col-span-4 md:col-span-8 lg:col-span-3">
          <p className="kicker text-muted lg:pt-4">{kicker}</p>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-9">
          <p className="max-w-[30ch] font-display text-[clamp(1.625rem,1rem+2.3vw,3.5rem)] leading-[1.22]">
            {words.map((w, i) => (
              <span key={i} className="intro-word">
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          {cta && <div className="mt-10 lg:mt-14">{cta}</div>}
        </div>
      </div>
    </section>
  );
}
"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Reveal from "@/components/motion/Reveal";

export default function Steps({ kicker, title, steps = [], tone = "dark" }) {
  const root = useRef(null);
  const dark = tone === "dark";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = gsap.utils.toArray(".step");

      mm.add("(prefers-reduced-motion: reduce)", () => {
        items.forEach((el) => el.classList.add("is-on"));
        gsap.set(".step-line", { scale: 1 });
      });

      mm.add(
        {
          desktop: "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 63.98rem) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const line = ctx.conditions.desktop ? ".step-line-h" : ".step-line-v";
          gsap.fromTo(
            line,
            ctx.conditions.desktop ? { scaleX: 0 } : { scaleY: 0 },
            {
              ...(ctx.conditions.desktop ? { scaleX: 1 } : { scaleY: 1 }),
              ease: "none",
              scrollTrigger: { trigger: ".steps-list", start: "top 75%", end: "bottom 60%", scrub: true },
            }
          );
          items.forEach((el) =>
            gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: ctx.conditions.desktop ? "top 70%" : "top 65%",
                onEnter: () => el.classList.add("is-on"),
                onLeaveBack: () => el.classList.remove("is-on"),
              },
            })
          );
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`band ${dark ? "bg-ink text-paper" : "bg-paper text-ink"}`}>
      <Reveal className="mb-[clamp(3rem,7vw,7rem)] max-w-3xl">
        <p className={`kicker mb-5 ${dark ? "text-paper/55" : "text-muted"}`}>{kicker}</p>
        <h2 className="text-display">{title}</h2>
      </Reveal>

      <ol className="steps-list relative grid gap-12 ps-10 lg:grid-cols-3 lg:gap-[var(--gap)] lg:ps-0 lg:pt-14">
        {/* Track and drawing line: horizontal (desktop) */}
        <span aria-hidden="true" className={`absolute inset-x-0 top-[7px] hidden h-px lg:block ${dark ? "bg-paper/15" : "bg-ink/15"}`}>
          <span className={`step-line step-line-h block h-full origin-left rtl:origin-right ${dark ? "bg-paper" : "bg-ink"}`} />
        </span>
        {/* Vertical (phones and tablets) */}
        <span aria-hidden="true" className={`absolute inset-y-0 start-[7px] w-px lg:hidden ${dark ? "bg-paper/15" : "bg-ink/15"}`}>
          <span className={`step-line step-line-v block h-full w-full origin-top ${dark ? "bg-paper" : "bg-ink"}`} />
        </span>

        {steps.map((s, i) => (
          <li
            key={i}
            className="step relative opacity-35 transition-opacity duration-700 [&.is-on]:opacity-100 [&.is-on_.dot]:bg-current"
          >
            <span
              aria-hidden="true"
              className={`dot absolute -start-10 top-1.5 h-[15px] w-[15px] rounded-full border transition-colors duration-500 lg:start-0 lg:-top-14 ${
                dark ? "border-paper bg-ink" : "border-ink bg-paper"
              }`}
            />
            <h3 className="text-title">{s.title}</h3>
            <p className={`mt-3 max-w-[34ch] ${dark ? "text-paper/65" : "text-muted"}`}>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
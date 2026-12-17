"use client";

import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";

const ARCH = { clipPath: "inset(0 round 9999px 9999px 0 0)" };

export default function ServicesShowcase({ items = [] }) {
  const [active, setActive] = useState(0);
  const root = useRef(null);

  // Desktop: the row crossing the middle of the screen becomes active
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        gsap.utils.toArray(".svc-row", root.current).forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 60%",
            end: "bottom 60%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
      });
    },
    { scope: root }
  );

  let lastGroup = null;

  return (
    <div ref={root}>
      {/* ---------- Desktop ---------- */}
      <div className="grid-site hidden lg:grid">
        <div className="col-span-5">
          <div className="sticky top-[calc(var(--header-h)+5vh)] h-[calc(100svh-var(--header-h)-12vh)] max-h-[52rem]">
            <div className="relative h-full overflow-hidden" style={ARCH}>
              {items.map((it, i) => (
                <div
                  key={it.slug}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-lux ${
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                >
                  <Media {...it.media} sizes="40vw" />
                </div>
              ))}
            </div>
            <p className="kicker mt-5 text-paper/50">{items[active]?.groupLabel}</p>
          </div>
        </div>

        <ul className="col-span-6 col-start-7">
          {items.map((it, i) => {
            const showGroup = it.group !== lastGroup;
            lastGroup = it.group;
            return (
              <li key={it.slug} className="svc-row">
                {showGroup && (
                  <p className={`kicker pb-4 text-paper/45 ${i === 0 ? "" : "pt-16"}`}>{it.groupLabel}</p>
                )}
                <Link
                  href={it.href}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group flex items-center justify-between gap-8 border-b border-paper/12 py-7 transition-opacity duration-500 ${
                    i === active ? "opacity-100" : "opacity-40 hover:opacity-100"
                  }`}
                >
                  <span>
                    <span className="block font-display text-[clamp(1.75rem,1.1rem+1.5vw,2.75rem)] leading-tight">
                      {it.name}
                    </span>
                    <span className="mt-2 block text-paper/60">{it.short}</span>
                  </span>
                  <ArrowIcon className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ---------- Phone and tablet: swipe cards ---------- */}
      <div className="-mx-[var(--gutter)] lg:hidden">
        <ul className="flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((it) => (
            <li key={it.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[36%]">
              <Link href={it.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden" style={ARCH}>
                  <Media {...it.media} sizes="(min-width: 768px) 36vw, 78vw" />
                </div>
                <p className="kicker mt-5 text-paper/45">{it.groupLabel}</p>
                <h3 className="mt-2 text-title">{it.name}</h3>
                <p className="mt-2 text-sm text-paper/60">{it.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
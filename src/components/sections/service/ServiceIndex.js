"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";

const ease = [0.2, 0.7, 0.1, 1];

export default function ServiceIndex({ items = [], groups = [] }) {
  const t = useTranslations("ServicesIndex");
  const [filter, setFilter] = useState("all");
  const [hover, setHover] = useState(null);
  const list = useRef(null);
  const follower = useRef(null);
  const move = useRef(null);

  const visible = filter === "all" ? items : items.filter((i) => i.group === filter);

  // Cursor-following image (desktop pointer devices only)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem) and (hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const xTo = gsap.quickTo(follower.current, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(follower.current, "y", { duration: 0.6, ease: "power3" });
        move.current = (e) => {
          const r = list.current.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
        };
        return () => (move.current = null);
      });
    },
    { scope: list }
  );

  const tabs = [{ id: "all", label: t("all") }, ...groups];

  return (
    <div>
      {/* Filters */}
      <div className="-mx-[var(--gutter)] mb-10 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:mb-14">
        <div role="group" aria-label={t("filterLabel")} className="flex w-max gap-2">
          {tabs.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={filter === g.id}
              onClick={() => setFilter(g.id)}
              className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-sm transition-colors duration-300 ${
                filter === g.id ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <p className="kicker mb-6 text-muted">{t("count", { count: visible.length })}</p>

      <div ref={list} onMouseMove={(e) => move.current?.(e)} className="relative">
        {/* Follower (desktop) */}
        <div
          ref={follower}
          aria-hidden="true"
          className={`pointer-events-none absolute start-0 top-0 z-10 hidden aspect-[3/4] w-[clamp(14rem,18vw,20rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-[opacity,scale] duration-500 ease-lux lg:block rtl:translate-x-1/2 ${
            hover !== null ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {items.map((it) => (
            <div key={it.slug} className={`absolute inset-0 transition-opacity duration-500 ${hover === it.slug ? "opacity-100" : "opacity-0"}`}>
              <Media {...it.media} sizes="20vw" />
            </div>
          ))}
        </div>

        <ul onMouseLeave={() => setHover(null)} className="border-t border-ink/15">
          <AnimatePresence initial={false}>
            {visible.map((it) => (
              <motion.li
                key={it.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease }}
                className="border-b border-ink/15"
              >
                <Link
                  href={it.href}
                  onMouseEnter={() => setHover(it.slug)}
                  onFocus={() => setHover(it.slug)}
                  className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 py-6 transition-opacity duration-500 lg:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)_auto] lg:gap-[var(--gap)] lg:py-9 ${
                    hover && hover !== it.slug ? "lg:opacity-30" : ""
                  }`}
                >
                  {/* Thumbnail (phones and tablets) */}
                  <span className="relative block aspect-[4/5] w-16 overflow-hidden sm:w-20 lg:hidden">
                    <Media {...it.media} sizes="80px" />
                  </span>
                  <span className="kicker hidden text-muted lg:block">{it.groupLabel}</span>
                  <span>
                    <span className="kicker mb-2 block text-muted lg:hidden">{it.groupLabel}</span>
                    <span className="block font-display text-[clamp(1.5rem,1rem+2.4vw,3.75rem)] leading-[1.05] transition-transform duration-500 ease-lux lg:group-hover:translate-x-3 lg:rtl:group-hover:-translate-x-3">
                      {it.name}
                    </span>
                  </span>
                  <span className="hidden text-sm text-muted lg:block">{it.short}</span>
                  <ArrowIcon className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}
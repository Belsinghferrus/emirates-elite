"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import Media from "@/components/ui/Media";

const ease = [0.2, 0.7, 0.1, 1];
// Alternating editorial sizes on desktop
const LAYOUT = [
  { col: "lg:col-span-7", ratio: "aspect-[4/3]" },
  { col: "lg:col-span-5", ratio: "aspect-[4/5]" },
  { col: "lg:col-span-5", ratio: "aspect-[4/5]" },
  { col: "lg:col-span-7", ratio: "aspect-[4/3]" },
];

export default function JournalGrid({ posts = [], categories = [], labels }) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? posts : posts.filter((p) => p.category === filter);
  const tabs = [{ id: "all", label: labels.all }, ...categories];

  return (
    <div>
      <div className="-mx-[var(--gutter)] mb-12 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:mb-16">
        <div role="group" aria-label={labels.filter} className="flex w-max gap-2">
          {tabs.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-sm transition-colors duration-300 ${
                filter === c.id ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="grid gap-x-[var(--gap)] gap-y-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
        <AnimatePresence initial={false}>
          {visible.map((p, i) => {
            const l = LAYOUT[i % LAYOUT.length];
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, ease }}
                className={`${l.col} ${i % 2 === 1 ? "lg:mt-24" : ""}`}
              >
                <Link href={`/journal/${p.slug}`} className="group block">
                  <div className={`relative overflow-hidden ${l.ratio}`}>
                    <div className="absolute inset-0 transition-transform duration-[1.4s] ease-lux group-hover:scale-105">
                      <Media {...p.cover} sizes="(min-width: 1024px) 50vw, 100vw" />
                    </div>
                  </div>
                  <p className="kicker mt-6 text-muted">{p.meta}</p>
                  <h2 className="mt-3 max-w-[26ch] text-[clamp(1.5rem,1.15rem+1.2vw,2.25rem)] leading-tight">{p.title}</h2>
                  <p className="mt-3 max-w-[48ch] text-muted">{p.excerpt}</p>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
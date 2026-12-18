"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Media from "@/components/ui/Media";
import LocalTime from "@/components/ui/LocalTime";
import Button from "@/components/ui/Button";
import { PlusIcon } from "@/components/ui/Icons";

const ease = [0.2, 0.7, 0.1, 1];

export default function CityExplorer({ cities = [], types = {}, labels }) {
  const [active, setActive] = useState(cities[0]?.id);
  const current = cities.find((c) => c.id === active) ?? cities[0];
  const groups = ["office", "partner"].map((type) => ({ type, items: cities.filter((c) => c.type === type) }));

  const Details = ({ c }) => (
    <>
      <p className="kicker text-muted">{c.role}</p>
      <p className="mt-4 text-lead text-ink/80">{c.text}</p>
      <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
        <div>
          <dt className="text-sm text-muted">{labels.localTime}</dt>
          <dd className="mt-1 font-display text-title"><LocalTime tz={c.tz} /></dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{labels.services}</dt>
          <dd className="mt-1">{c.services}</dd>
        </div>
      </dl>
    </>
  );

  return (
    <div className="grid-site lg:items-start">
      {/* List */}
      <div className="col-span-4 md:col-span-8 lg:col-span-6">
        {groups.map((g) => (
          <div key={g.type} className="mb-14 last:mb-0">
            <p className="kicker mb-4 text-muted">{types[g.type]}</p>
            <ul className="border-t border-ink/15">
              {g.items.map((c) => {
                const on = c.id === active;
                return (
                  <li key={c.id} className="border-b border-ink/15">
                    <button
                      type="button"
                      onClick={() => setActive(on ? null : c.id)}
                      onMouseEnter={() => window.matchMedia("(min-width: 64rem)").matches && setActive(c.id)}
                      aria-expanded={on}
                      className={`flex w-full items-center justify-between gap-6 py-5 text-start transition-opacity duration-500 lg:py-6 ${
                        on ? "opacity-100" : "opacity-45 hover:opacity-100"
                      }`}
                    >
                      <span className="font-display text-[clamp(2rem,1.3rem+2.6vw,4rem)] leading-none">{c.name}</span>
                      <span className="flex items-center gap-4">
                        <LocalTime tz={c.tz} className="hidden text-sm text-muted sm:inline" />
                        <span className="lg:hidden"><PlusIcon open={on} /></span>
                      </span>
                    </button>

                    {/* Phone/tablet: details expand inline */}
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="pb-8">
                            <div className="relative mb-6 aspect-[16/10] overflow-hidden">
                              <Media {...c.media} sizes="100vw" />
                            </div>
                            <Details c={c} />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Desktop: sticky panel */}
      {current && (
        <aside className="hidden lg:sticky lg:top-[calc(var(--header-h)+5vh)] lg:col-span-5 lg:col-start-8 lg:block">
          <div className="relative aspect-[4/5] overflow-hidden" style={{ clipPath: "inset(0 round 9999px 9999px 0 0)" }}>
            {cities.map((c) => (
              <div
                key={c.id}
                className={`absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-lux ${
                  c.id === current.id ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              >
                <Media {...c.media} sizes="40vw" />
              </div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease }}
              className="mt-8"
            >
              <h2 className="text-display">{current.name}</h2>
              <div className="mt-4"><Details c={current} /></div>
              <Button href="/contact" variant="outlineDark" className="mt-8">{labels.enquire}</Button>
            </motion.div>
          </AnimatePresence>
        </aside>
      )}
    </div>
  );
}
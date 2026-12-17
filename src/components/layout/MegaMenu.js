"use client";

import { motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import Placeholder from "@/components/ui/Placeholder";
import { ArrowIcon } from "@/components/ui/Icons";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } };
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.7, 0.1, 1] } },
};

export default function MegaMenu({ group, onMouseEnter }) {
  const withImages = group.items.some((i) => i.slug);

  return (
    <motion.div
      id="mega-panel"
      onMouseEnter={onMouseEnter}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
      className="absolute inset-x-0 top-full border-b border-paper/10 bg-ink"
    >
      <div className="px-gutter grid-site py-12">
        <div className="col-span-4 lg:col-span-3">
          <p className="kicker text-muted-dark">{group.label}</p>
          <p className="eyebrow mt-4 max-w-[22ch] text-paper/85">{group.intro}</p>
        </div>

        <motion.ul
          variants={list}
          initial="hidden"
          animate="show"
          className={`col-span-4 grid gap-site lg:col-span-9 ${
            withImages ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-3"
          }`}
        >
          {group.items.map((it) => (
            <motion.li key={it.href} variants={item}>
              <Link href={it.href} className="group block">
                {withImages && (
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-lux group-hover:scale-105">
                      <Placeholder label={it.label} />
                    </div>
                  </div>
                )}
                <span className="flex items-center justify-between gap-4 border-b border-paper/15 pb-4">
                  <span>
                    <span className="block font-display text-title">{it.label}</span>
                    {it.sub && <span className="mt-1 block text-sm text-paper/55">{it.sub}</span>}
                  </span>
                  <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}
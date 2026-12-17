"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PlusIcon } from "./Icons";

export default function Accordion({ items = [], defaultOpen = 0, tone = "light" }) {
  const [open, setOpen] = useState(defaultOpen);
  const uid = useId();
  const line = tone === "light" ? "border-ink/15" : "border-paper/15";
  const muted = tone === "light" ? "text-muted" : "text-paper/60";

  return (
    <div className={`border-t ${line}`}>
      {items.map((it, i) => {
        const on = open === i;
        const panelId = `${uid}-panel-${i}`;
        return (
          <div key={i} className={`border-b ${line}`}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={panelId}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-start text-title"
              >
                {it.title}
                <PlusIcon open={on} className="h-4 w-4 shrink-0" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`measure pb-7 ${muted}`}>{it.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
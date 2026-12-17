"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useLenis } from "@/components/motion/SmoothScroll";
import { PlusIcon, ArrowIcon } from "@/components/ui/Icons";
import LanguageSwitcher from "./LanguageSwitcher";

const ease = [0.2, 0.7, 0.1, 1];

export default function MobileMenu({ open, menu, onClose }) {
  const t = useTranslations("Nav");
  const lenis = useLenis();
  const [expanded, setExpanded] = useState(null);
  const panelRef = useRef(null);

  // Lock page scroll while open
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    panelRef.current?.querySelector("button, a")?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  // Close if the window grows to desktop width
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 80rem)");
    const onChange = (e) => e.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t("menu")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.4, ease }}
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink pt-(--header-h) text-paper xl:hidden"
        >
          <nav aria-label="Mobile" className="px-gutter flex-1 pt-6">
            <ul>
              {menu.map((m, i) => {
                const isOpen = expanded === m.id;
                return (
                  <motion.li
                    key={m.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease }}
                    className="border-b border-paper/12"
                  >
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : m.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-16 w-full items-center justify-between text-start font-display text-[1.625rem]"
                    >
                      {m.label}
                      <PlusIcon open={isOpen} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease }}
                          className="overflow-hidden"
                        >
                          {m.items.map((it) => (
                            <li key={it.href}>
                              <Link
                                href={it.href}
                                onClick={onClose}
                                className="flex min-h-12 items-center justify-between gap-4 py-2 ps-1 text-paper/80"
                              >
                                <span>
                                  {it.label}
                                  {it.sub && <span className="block text-sm text-paper/45">{it.sub}</span>}
                                </span>
                                <ArrowIcon />
                              </Link>
                            </li>
                          ))}
                          <li className="h-4" />
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
              {[
                { href: "/membership", label: t("membership") },
                { href: "/contact", label: t("contact") },
              ].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.05, ease }}
                  className="border-b border-paper/12"
                >
                  <Link href={l.href} onClick={onClose} className="flex min-h-16 items-center font-display text-[1.625rem]">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4 } }}
            className="px-gutter flex flex-col gap-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]"
          >
            <LanguageSwitcher className="self-start sm:hidden" />
            <Link href="/contact" onClick={onClose}
              className="inline-flex min-h-12 items-center justify-center bg-paper text-ink">
              {t("requestCall")}
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
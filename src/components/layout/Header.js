"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { SERVICE_GROUPS, serviceHref } from "@/content/services";
import Logo from "@/components/ui/Logo";
import { ChevronIcon } from "@/components/ui/Icons";
import LanguageSwitcher from "./LanguageSwitcher";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import {  FEATURES } from "@/content/site";

export default function Header() {
  const t = useTranslations("Nav");
  const ts = useTranslations("Services");
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(null);

  // Menu model shared by the desktop and mobile menus
  const menu = [
    ...SERVICE_GROUPS.map((g) => ({
      id: g.id,
      label: t(g.id),
      intro: t(`intro.${g.id}`),
      items: g.services.map((slug) => ({
        slug,
        href: serviceHref(slug),
        label: ts(`${slug}.name`),
        sub: ts(`${slug}.short`),
      })),
    })),
    {
      id: "about",
      label: t("about"),
      intro: t("intro.about"),
      items: [
        { href: "/our-story", label: t("ourStory") },
        { href: "/locations", label: t("locations") },
        ...(FEATURES.journal ? [{ href: "/journal", label: t("journal") }] : []),
      ],
    },
  ];
  const active = menu.find((m) => m.id === openId);

  // Scroll: switch to a solid background once the page moves (header always visible)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation
  useEffect(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, [pathname]);

  // Escape closes the desktop menu
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Clear any pending close timer on unmount
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openMenu = useCallback((id) => {
    clearTimeout(closeTimer.current);
    setOpenId(id);
  }, []);

  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenId(null), 160);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const solid = scrolled || openId || mobileOpen;

  return (
    <>
      <header
        onMouseLeave={scheduleClose}
        className={`fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,border-color] duration-500 ease-lux
          ${solid ? "border-b border-paper/10 bg-ink/92 backdrop-blur-md" : "border-b border-transparent bg-transparent"}`}
      >
        <div className="px-gutter flex h-(--header-h) items-center justify-between gap-4 xl:gap-6">
          <Logo className="w-32 sm:w-40 xl:w-44 2xl:w-52" priority />

          {/* Desktop navigation (1280px+) */}
          <nav
            aria-label="Main"
            className="hidden flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-2"
          >
            {menu.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-expanded={openId === m.id}
                aria-controls="mega-panel"
                onMouseEnter={() => openMenu(m.id)}
                onClick={() => (openId === m.id ? setOpenId(null) : openMenu(m.id))}
                className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap px-3 text-[0.9375rem] font-normal transition-opacity
                  ${openId && openId !== m.id ? "opacity-50" : "opacity-90 hover:opacity-100"}`}
              >
                {m.label}
                <span className={`transition-transform duration-300 ${openId === m.id ? "rotate-180" : ""}`}>
                  <ChevronIcon />
                </span>
              </button>
            ))}
            {[
              { href: "/membership", label: t("membership") },
              { href: "/contact", label: t("contact") },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={scheduleClose}
                className="flex min-h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] font-normal opacity-90 hover:opacity-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Switcher: tablet and up (on phones it's inside the mobile menu) */}
            <LanguageSwitcher size="sm" className="hidden sm:flex" />

            <Link
              href="/contact"
              className="hidden min-h-10 items-center whitespace-nowrap border border-paper/50 px-5 text-sm transition-colors duration-300 hover:bg-paper hover:text-ink xl:inline-flex"
            >
              {t("requestCall")}
            </Link>

            {/* Menu button (below 1280px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? t("close") : t("menu")}
              className="relative -me-2 h-11 w-11 shrink-0 xl:hidden"
            >
              <span
                className={`absolute inset-x-2.5 h-px bg-current transition-all duration-300 ${
                  mobileOpen ? "top-1/2 rotate-45" : "top-[17px]"
                }`}
              />
              <span
                className={`absolute inset-x-2.5 h-px bg-current transition-all duration-300 ${
                  mobileOpen ? "top-1/2 -rotate-45" : "top-[26px]"
                }`}
              />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {active && (
            <MegaMenu key={active.id} group={active} onMouseEnter={() => openMenu(active.id)} />
          )}
        </AnimatePresence>
      </header>

      <MobileMenu open={mobileOpen} menu={menu} onClose={closeMobile} />
    </>
  );
}
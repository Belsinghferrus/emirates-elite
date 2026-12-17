"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, localeMeta } from "@/i18n/routing";

export default function LanguageSwitcher({ tone = "light", size = "md", className = "" }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const t = useTranslations("LanguageSwitcher");

  const switchTo = (next) => {
    if (next === locale) return;
    startTransition(() => router.replace(pathname, { locale: next, scroll: false }));
  };

  const border = tone === "light" ? "border-paper/30" : "border-ink/25";
  const active = tone === "light" ? "bg-paper text-ink" : "bg-ink text-paper";
  const btn = size === "sm" ? "min-w-9 h-9 text-xs" : "min-w-11 h-11 text-[13px]";

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={`shrink-0 border ${border} ${isPending ? "opacity-60" : ""} ${className}`}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          aria-label={localeMeta[l].label}
          onClick={() => switchTo(l)}
          className={`${btn} px-2 transition-colors duration-300 ${
            l === locale ? active : "opacity-70 hover:opacity-100"
          }`}
        >
          {localeMeta[l].short}
        </button>
      ))}
    </div>
  );
}
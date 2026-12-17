import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "ar"],
  defaultLocale: "en",
  localePrefix: "always", // /en, /fr, /ar (best for SEO and hreflang)
});

// One place for per-locale metadata
export const localeMeta = {
  en: { label: "English", short: "EN", dir: "ltr", og: "en_US" },
  fr: { label: "Français", short: "FR", dir: "ltr", og: "fr_FR" },
  ar: { label: "العربية", short: "ع", dir: "rtl", og: "ar_AE" },
};

export const getDir = (locale) => localeMeta[locale]?.dir ?? "ltr";
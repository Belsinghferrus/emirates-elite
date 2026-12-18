import { routing } from "@/i18n/routing";

export function pageMetadata({ locale, path = "", title, description }) {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: { title, description, url: `/${locale}${path}` },
  };
}
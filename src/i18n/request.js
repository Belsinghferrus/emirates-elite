import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

// Per-page message files in src/messages/pages/{locale}/. Add new pages here.
const PAGES = ["story", "membership", "servicesIndex", "locations", "contact", "legal", "journal", "presence"];

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const messages = { ...(await import(`../messages/${locale}.json`)).default };
  for (const page of PAGES) {
    const mod = await import(`../messages/pages/${locale}/${page}.json`);
    Object.assign(messages, mod.default);
  }

  return { locale, timeZone: "Asia/Dubai", messages };
});
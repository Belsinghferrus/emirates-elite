import en from "./data/en.json";
import fr from "./data/fr.json";
import ar from "./data/ar.json";

export const SERVICE_GROUPS = [
  { id: "transportation", services: ["chauffeur-service", "private-jet", "helicopter"] },
  { id: "security", services: ["close-protection", "security-driver"] },
  { id: "travel", services: ["vip-airport", "yacht", "business-travel"] },
  { id: "lifestyle", services: ["events", "lifestyle-concierge"] },
];

export const SERVICES = SERVICE_GROUPS.flatMap((g) =>
  g.services.map((slug) => ({ slug, group: g.id }))
);

export const serviceHref = (slug) => `/services/${slug}`;

const DATA = { en, fr, ar };

/** Service content for a locale. Missing translations fall back to English. */
export function getService(locale, slug) {
  const meta = SERVICES.find((s) => s.slug === slug);
  const base = DATA.en[slug];
  if (!meta || !base) return null;
  return { ...base, ...(DATA[locale]?.[slug] ?? {}), slug, group: meta.group };
}

/** Same-group services first, then others. */
export function getRelated(slug, count = 3) {
  const meta = SERVICES.find((s) => s.slug === slug);
  if (!meta) return [];
  const same = SERVICES.filter((s) => s.group === meta.group && s.slug !== slug);
  const other = SERVICES.filter((s) => s.group !== meta.group);
  return [...same, ...other].slice(0, count);
}
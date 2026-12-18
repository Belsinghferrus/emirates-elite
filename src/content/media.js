// Each slot points to /images/<path>.webp (made by `npm run images` from images-src/<path>.jpg).
// Add alt text per language once the final photo is chosen:
//   alt: { en: "...", fr: "...", ar: "..." }
// Optional focal point for cropping: position: "50% 30%"
const img = (path, label, extra = {}) => ({ src: `/images/${path}.webp`, alt: "", label, ...extra });

export const MEDIA = {
  // Home
  homeHero: { ...img("home/hero", "Hero: saloon arriving, skyline at dusk"), video: null },
  why: img("home/why", "Chauffeur in suit, portrait"),
  contact: img("home/contact", "Rear cabin, city lights"),
  closing: img("home/closing", "Jet on runway at golden hour"),

  services: {
    "chauffeur-service": img("services/chauffeur-service", "Chauffeur opening a rear door"),
    "private-jet": img("services/private-jet", "Private jet on the apron"),
    helicopter: img("services/helicopter", "Helicopter over the coastline"),
    "close-protection": img("services/close-protection", "Protection officer, evening arrival"),
    "security-driver": img("services/security-driver", "Armoured SUV, night"),
    "vip-airport": img("services/vip-airport", "Private terminal lounge"),
    yacht: img("services/yacht", "Motor yacht at anchor"),
    "business-travel": img("services/business-travel", "Executive in rear seat with tablet"),
    events: img("services/events", "Desert dinner setting"),
    "lifestyle-concierge": img("services/lifestyle-concierge", "Private dining room"),
  },

  quoteFloats: [1, 2, 3, 4].map((n) => img(`quotes/${n}`, `Quote float ${n}`)),
  lifestyle: ["dining", "access", "events", "residences", "art", "weddings"].map((k) =>
    img(`lifestyle/${k}`, `Lifestyle: ${k}`)
  ),
  experience: [1, 2, 3, 4, 5].map((n) => img(`experience/${n}`, `Experience ${n}`)),
  membership: {
    private: img("membership/private", "Private membership"),
    corporate: img("membership/corporate", "Corporate membership"),
  },

  // Inner pages
  membershipHero: img("membership/hero", "Membership: private lounge, portrait"),
  story: {
    hero: img("story/hero", "Story: city at dusk from above, wide"),
    chapter: img("story/chapter", "Story: coordinator at work"),
    standards: img("story/standards", "Story: chauffeur training, full-bleed"),
  },
  locations: Object.fromEntries(
    ["dubai", "abu-dhabi", "riyadh", "doha", "london", "paris", "geneva", "monaco"].map((id) => [
      id,
      img(`locations/${id}`, `City: ${id}`),
    ])
  ),
};

// Three gallery images per service: services/<slug>-1, -2, -3
export const serviceGallery = (slug) => [
  img(`services/${slug}-1`, `${slug}: wide`),
  img(`services/${slug}-2`, `${slug}: detail`),
  img(`services/${slug}-3`, `${slug}: interior`),
];
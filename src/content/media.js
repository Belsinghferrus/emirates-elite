const ph = (label) => ({ src: null, alt: "", label });

export const MEDIA = {
  // 1. Hero: add `video` (mp4) for a moving hero; `src` is used as the poster or fallback
  homeHero: { ...ph("Hero: saloon arriving, skyline at dusk"), video: null },

  // 3. Services showcase (one per service)
  services: {
    "chauffeur-service": ph("Chauffeur opening a rear door"),
    "private-jet": ph("Private jet on the apron"),
    helicopter: ph("Helicopter over the coastline"),
    "close-protection": ph("Protection officer, evening arrival"),
    "security-driver": ph("Armoured SUV, night"),
    "vip-airport": ph("Private terminal lounge"),
    yacht: ph("Motor yacht at anchor"),
    "business-travel": ph("Executive in rear seat with tablet"),
    events: ph("Desert dinner setting"),
    "lifestyle-concierge": ph("Private dining room"),
  },

  // 5. Quotes floating images
  quoteFloats: [ph("Jet on tarmac"), ph("Yacht"), ph("Car interior"), ph("Rooftop terrace")],

  // 6–13 (filled in 5B/5C)
  why: ph("Chauffeur in suit, portrait"),
  lifestyle: [ph("Dining"), ph("Access"), ph("Events"), ph("Residences"), ph("Art"), ph("Weddings")],
  experience: [ph("Dawn departure"), ph("Coastline"), ph("City transfer"), ph("Sunset on the water"), ph("Dunes dinner")],
  membership: { private: ph("Private membership"), corporate: ph("Corporate membership") },
  contact: ph("Rear cabin, city lights"),
  closing: ph("Jet on runway at golden hour"),


  story: {
    hero: ph("Story: wide cinematic, city at dusk from above"),
    chapter: ph("Story: team briefing / coordinator at work"),
    standards: ph("Story: chauffeur in training, full-bleed"),
  },
  membershipHero: ph("Membership: private lounge interior, portrait"),


  locations: {
    dubai: ph("Dubai: skyline at blue hour"),
    "abu-dhabi": ph("Abu Dhabi: corniche at dusk"),
    riyadh: ph("Riyadh: skyline at night"),
    doha: ph("Doha: West Bay towers"),
    london: ph("London: Mayfair street, evening"),
    paris: ph("Paris: avenue at night"),
    geneva: ph("Geneva: lakefront"),
    monaco: ph("Monaco: harbour with yachts"),
  },
};


// Three gallery images per service. Add real ones under MEDIA.serviceGallery[slug] when available.
export const serviceGallery = (slug) =>
    MEDIA.serviceGallery?.[slug] ?? [
      ph("Service detail: wide shot"),
      ph("Service detail: close-up"),
      ph("Service detail: interior"),
    ];
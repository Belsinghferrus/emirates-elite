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
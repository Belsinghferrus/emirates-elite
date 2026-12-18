// SAMPLE network. Confirm with the client.
// coords = [longitude, latitude]

// Offices and partner cities: Locations page, clocks and globe buttons
export const LOCATIONS = [
    { id: "dubai", tz: "Asia/Dubai", type: "office", coords: [55.2708, 25.2048] },
    { id: "abu-dhabi", tz: "Asia/Dubai", type: "office", coords: [54.3773, 24.4539] },
    { id: "riyadh", tz: "Asia/Riyadh", type: "partner", coords: [46.6753, 24.7136] },
    { id: "doha", tz: "Asia/Qatar", type: "partner", coords: [51.531, 25.2854] },
    { id: "london", tz: "Europe/London", type: "partner", coords: [-0.1276, 51.5072] },
    { id: "paris", tz: "Europe/Paris", type: "partner", coords: [2.3522, 48.8566] },
    { id: "geneva", tz: "Europe/Zurich", type: "partner", coords: [6.1432, 46.2044] },
    { id: "monaco", tz: "Europe/Monaco", type: "partner", coords: [7.4246, 43.7384] },
  ];
  
  // Destinations served through the partner network (globe only)
  export const DESTINATIONS = [
    { id: "new-york", coords: [-74.006, 40.7128] },
    { id: "los-angeles", coords: [-118.2437, 34.0522] },
    { id: "miami", coords: [-80.1918, 25.7617] },
    { id: "sao-paulo", coords: [-46.6333, -23.5505] },
    { id: "milan", coords: [9.19, 45.4642] },
    { id: "istanbul", coords: [28.9784, 41.0082] },
    { id: "cape-town", coords: [18.4241, -33.9249] },
    { id: "mumbai", coords: [72.8777, 19.076] },
    { id: "maldives", coords: [73.5093, 4.1755] },
    { id: "singapore", coords: [103.8198, 1.3521] },
    { id: "hong-kong", coords: [114.1694, 22.3193] },
    { id: "tokyo", coords: [139.6503, 35.6762] },
    { id: "sydney", coords: [151.2093, -33.8688] },
  ];
  
  // Extra links between cities (besides Dubai to everywhere)
  export const ROUTES = [
    ["london", "new-york"],
    ["new-york", "los-angeles"],
    ["paris", "tokyo"],
    ["singapore", "sydney"],
    ["london", "cape-town"],
    ["miami", "sao-paulo"],
  ];
  
  export const HERO_CLOCKS = ["dubai", "riyadh", "london", "paris"];
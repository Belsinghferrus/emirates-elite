import {
    Cormorant_Garamond,
    Jost,
    Noto_Naskh_Arabic,
    IBM_Plex_Sans_Arabic,
  } from "next/font/google";
  
  export const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600"],
    style: ["normal", "italic"],
    variable: "--font-cormorant",
    display: "swap",
  });
  
  export const jost = Jost({
    subsets: ["latin"],
    weight: ["300", "400", "500"],
    variable: "--font-jost",
    display: "swap",
  });
  
  export const naskh = Noto_Naskh_Arabic({
    subsets: ["arabic"],
    weight: ["400", "500", "600"],
    variable: "--font-naskh",
    display: "swap",
  });
  
  export const plexArabic = IBM_Plex_Sans_Arabic({
    subsets: ["arabic"],
    weight: ["300", "400", "500"],
    variable: "--font-plex-ar",
    display: "swap",
  });
  
  export const fontVariables = [cormorant, jost, naskh, plexArabic]
    .map((f) => f.variable)
    .join(" ");
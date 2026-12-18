import Image from "next/image";
import { useLocale } from "next-intl";
import manifest from "@/content/image-manifest.json";
import Placeholder from "./Placeholder";

export default function Media({
  src,
  alt = "",
  label,
  sizes = "100vw",
  priority = false,
  tone = "dark",
  position, // focal point, e.g. "50% 30%"
  className = "object-cover",
}) {
  const locale = useLocale();
  const info = src ? manifest[src] : null;

  // No file yet: keep the labelled placeholder
  if (!info) return <Placeholder label={label || "Image"} tone={tone} />;

  const altText = typeof alt === "object" ? alt[locale] ?? alt.en ?? "" : alt;

  return (
    <Image
      src={src}
      alt={altText}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={info.blurDataURL}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
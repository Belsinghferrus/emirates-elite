import Image from "next/image";
import Placeholder from "./Placeholder";

/** Fills its (relative or absolute) parent. Shows the real image, or a labelled placeholder until one exists. */
export default function Media({
  src,
  alt = "",
  label,
  sizes = "100vw",
  priority = false,
  tone = "dark",
  className = "object-cover",
}) {
  if (!src) return <Placeholder label={label || alt || "Image"} tone={tone} />;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />;
}
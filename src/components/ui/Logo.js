import Image from "next/image";
import { Link } from "@/i18n/navigation";

export default function Logo({ tone = "light", className = "", priority = false }) {
  return (
    <Link href="/" aria-label="Emirates Elite, home" className={`block shrink-0 ${className}`}>
      <Image
        src={tone === "light" ? "/brand/logo-white.png" : "/brand/logo-black.png"}
        alt="Emirates Elite"
        width={1349}
        height={207}
        priority={priority}
        className="h-auto w-full"
      />
    </Link>
  );
}
"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";

export default function LocalTime({ tz, className = "" }) {
  const locale = useLocale();
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const text = now
    ? new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now)
    : "--:--";

  return <time className={`tabular-nums ${className}`}>{text}</time>;
}          
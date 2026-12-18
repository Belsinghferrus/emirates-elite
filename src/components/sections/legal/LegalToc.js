"use client";

import { useEffect, useState } from "react";

export default function LegalToc({ items = [], label }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  const list = (
    <ol className="border-s border-line">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            className={`-ms-px block border-s py-2.5 ps-5 text-sm transition-colors ${
              active === i.id ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {i.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Phone/tablet */}
      <details className="mb-12 border border-line lg:hidden">
        <summary className="flex min-h-12 cursor-pointer items-center px-5 text-sm">{label}</summary>
        <div className="px-5 pb-5">{list}</div>
      </details>
      {/* Desktop */}
      <nav aria-label={label} className="hidden lg:block">
        <p className="kicker mb-5 text-muted">{label}</p>
        {list}
      </nav>
    </>
  );
}
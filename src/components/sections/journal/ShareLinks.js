"use client";

import { useState } from "react";

export default function ShareLinks({ url, title, labels }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  const enc = encodeURIComponent;
  const links = [
    { label: labels.whatsapp, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: labels.linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: labels.email, href: `mailto:?subject=${enc(title)}&body=${enc(url)}` },
  ];

  const item = "flex min-h-11 items-center text-sm text-muted transition-colors hover:text-ink";

  return (
    <div>
      <p className="kicker mb-4 text-muted">{labels.label}</p>
      <ul className="flex flex-wrap gap-x-6 lg:flex-col lg:gap-x-0">
        <li>
          <button type="button" onClick={copy} className={item} aria-live="polite">
            {copied ? labels.copied : labels.copy}
          </button>
        </li>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} rel="noopener" className={item}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
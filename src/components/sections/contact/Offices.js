import Reveal from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/Icons";

export default function Offices({ kicker, title, offices = [], mapsLabel, otherKicker, others = [], sample }) {
  return (
    <section className="band bg-paper text-ink">
      <Reveal className="mb-[clamp(2.5rem,5vw,5rem)]">
        <p className="kicker mb-5 text-muted">{kicker}</p>
        <h2 className="text-display">{title}</h2>
      </Reveal>

      <Reveal stagger={0.1} className="grid gap-[var(--gap)] md:grid-cols-2">
        {offices.map((o) => (
          <div key={o.name} className="flex flex-col border border-line p-[clamp(1.5rem,3vw,3rem)]">
            <h3 className="text-title">{o.name}</h3>
            <p className="mt-4 text-muted">{o.address}</p>
            <p className="mt-2 text-sm text-muted">{o.note}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address)}`}
              rel="noopener"
              className="group mt-8 inline-flex min-h-11 items-center gap-3 self-start border-b border-ink/40 pb-1"
            >
              {mapsLabel}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </div>
        ))}
      </Reveal>

      <Reveal className="mt-[clamp(3rem,6vw,6rem)]">
        <p className="kicker mb-6 text-muted">{otherKicker}</p>
        <div className="grid gap-[var(--gap)] border-t border-line pt-8 sm:grid-cols-3">
          {others.map((o) => (
            <div key={o.label}>
              <p className="text-sm text-muted">{o.label}</p>
              <a href={`mailto:${o.email}`} className="mt-1 inline-block text-lg hover:underline">{o.email}</a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-xs text-muted">{sample}</p>
      </Reveal>
    </section>
  );
}
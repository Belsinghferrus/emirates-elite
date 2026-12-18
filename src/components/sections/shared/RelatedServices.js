import { Link } from "@/i18n/navigation";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";

const ARCH = { clipPath: "inset(0 round 9999px 9999px 0 0)" };

export default function RelatedServices({ kicker, title, items = [] }) {
  return (
    <section className="band bg-paper text-ink">
      <Reveal className="mb-[clamp(2.5rem,5vw,5rem)]">
        <p className="kicker mb-5 text-muted">{kicker}</p>
        <h2 className="text-display">{title}</h2>
      </Reveal>

      <Reveal stagger={0.1} className="grid gap-x-[var(--gap)] gap-y-12 md:grid-cols-3">
        {items.map((it) => (
          <Link key={it.slug} href={it.href} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden md:aspect-[3/4]" style={ARCH}>
              <div className="absolute inset-0 transition-transform duration-[1.2s] ease-lux group-hover:scale-105">
                <Media {...it.media} sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
            </div>
            <p className="kicker mt-6 text-muted">{it.groupLabel}</p>
            <h3 className="mt-2 flex items-center justify-between gap-4 text-title">
              {it.name}
              <ArrowIcon className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </h3>
            <p className="mt-2 text-sm text-muted">{it.short}</p>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
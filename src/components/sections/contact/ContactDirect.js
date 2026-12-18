import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import EnquiryForm from "@/components/sections/shared/EnquiryForm";
import { ArrowIcon } from "@/components/ui/Icons";

export default function ContactDirect({ kicker, lines, sub, channels = [], hours, options = [] }) {
  return (
    <section className="px-gutter bg-ink pb-[var(--band-y)] pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] text-paper">
      <div className="grid-site lg:items-start">
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <Reveal y={16}>
            <p className="kicker mb-7 text-paper/60">{kicker}</p>
          </Reveal>
          <SplitLines lines={lines} className="text-hero measure-title" />
          <Reveal delay={0.5}>
            <p className="text-lead mt-7 text-paper/70">{sub}</p>
          </Reveal>

          <Reveal delay={0.6} stagger={0.08} className="mt-12 border-b border-paper/15">
            {channels.map((c) => (
              <a key={c.label} href={c.href} rel={c.href.startsWith("http") ? "noopener" : undefined}
                className="group flex items-center justify-between gap-6 border-t border-paper/15 py-6">
                <span>
                  <span className="kicker block text-paper/50">{c.label}</span>
                  <span dir={c.ltr ? "ltr" : undefined} className="mt-2 block font-display text-[clamp(1.375rem,1.05rem+1.3vw,2.25rem)]">
                    {c.value}
                  </span>
                </span>
                <ArrowIcon className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.8}>
            <p className="mt-8 text-sm text-paper/55">{hours}</p>
          </Reveal>
        </div>

        <Reveal y={50} delay={0.3}
          className="col-span-4 mt-14 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+3vh)] lg:col-span-6 lg:col-start-7 lg:mt-0">
          <div className="bg-paper p-[clamp(1.5rem,3vw,3rem)] text-ink">
            <EnquiryForm options={options} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
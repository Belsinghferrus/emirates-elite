import { Link } from "@/i18n/navigation";
import Reveal from "@/components/motion/Reveal";
import SplitLines from "@/components/motion/SplitLines";
import { ArrowIcon } from "@/components/ui/Icons";

export default function ArticleHeader({ meta, title, excerpt, backLabel }) {
  return (
    <section className="px-gutter bg-ink pb-[clamp(3rem,6vw,5rem)] pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))] text-paper">
      <div className="grid-site">
        <div className="col-span-4 md:col-span-8 lg:col-span-9">
          <Reveal y={12}>
            <Link href="/journal" className="group mb-10 inline-flex min-h-11 items-center gap-3 text-sm text-paper/60 hover:text-paper">
              <ArrowIcon className="h-4 w-4 -scale-x-100 transition-transform group-hover:-translate-x-1 rtl:scale-x-100 rtl:group-hover:translate-x-1" />
              {backLabel}
            </Link>
            <p className="kicker mb-6 text-paper/60">{meta}</p>
          </Reveal>
          <SplitLines lines={[title]} className="text-[clamp(2.125rem,1.5rem+2.6vw,4.25rem)] leading-[1.08] max-w-[22ch]" />
          <Reveal delay={0.4}>
            <p className="text-lead measure mt-7 text-paper/70">{excerpt}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
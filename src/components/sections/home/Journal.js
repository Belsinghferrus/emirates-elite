import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/content/journal";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";

export default async function Journal() {
  const locale = await getLocale();
  const t = await getTranslations("Home.journal");
  const tj = await getTranslations("Journal");
  const format = await getFormatter();
  const [feature, ...rest] = getPosts(locale).slice(0, 4);

  const meta = (p) =>
    `${tj(`categories.${p.category}`)} · ${format.dateTime(new Date(p.date), { dateStyle: "medium", timeZone: "UTC" })}`;

  return (
    <section className="band bg-mist text-ink">
      <div className="mb-[clamp(3rem,6vw,6rem)] flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <p className="kicker mb-5 text-muted">{t("kicker")}</p>
          <h2 className="text-display">{t("title")}</h2>
        </Reveal>
        <Reveal>
          <Button href="/journal" variant="outlineDark">{t("viewAll")}</Button>
        </Reveal>
      </div>

      <div className="grid-site">
        {/* Feature */}
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-7">
          <Link href={`/journal/${feature.slug}`} className="group block">
            <ImageReveal className="aspect-[4/3] lg:aspect-[16/11]">
              <div className="absolute inset-0 transition-transform duration-[1.4s] ease-lux group-hover:scale-105">
                <Media {...feature.cover} sizes="(min-width: 1024px) 58vw, 100vw" />
              </div>
            </ImageReveal>
            <p className="kicker mt-6 text-muted">{meta(feature)}</p>
            <h3 className="mt-3 max-w-[24ch] text-[clamp(1.5rem,1.15rem+1.3vw,2.375rem)] leading-tight">
              {feature.title}
            </h3>
          </Link>
        </Reveal>

        {/* List */}
        <Reveal stagger={0.1} className="col-span-4 mt-6 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:mt-0">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/journal/${p.slug}`}
              className="group flex gap-5 border-t border-line py-6 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-6"
            >
              <div className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden sm:w-28">
                <div className="absolute inset-0 transition-transform duration-[1.2s] ease-lux group-hover:scale-105">
                  <Media {...p.cover} sizes="112px" />
                </div>
              </div>
              <div>
                <p className="kicker text-muted">{meta(p)}</p>
                <h3 className="mt-2 text-[1.25rem] leading-snug">{p.title}</h3>
              </div>
            </Link>
          ))}
          <p className="mt-6 text-xs text-muted">{tj("sample")}</p>
        </Reveal>
      </div>
    </section>
  );
}
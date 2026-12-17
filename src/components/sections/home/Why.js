import { getTranslations } from "next-intl/server";
import { MEDIA } from "@/content/media";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Parallax from "@/components/motion/Parallax";
import Media from "@/components/ui/Media";
import Accordion from "@/components/ui/Accordion";

export default async function Why() {
  const t = await getTranslations("Home.why");

  return (
    <section className="band bg-mist text-ink">
      <div className="grid-site lg:items-start">
        {/* Pinned image */}
        <div className="col-span-4 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+4vh)] lg:col-span-5">
          <ImageReveal className="aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:h-[calc(100svh-var(--header-h)-8vh)]">
            <Parallax speed={6} className="absolute inset-0">
              <Media {...MEDIA.why} sizes="(min-width: 1024px) 40vw, 100vw" />
            </Parallax>
          </ImageReveal>
        </div>

        {/* Content */}
        <div className="col-span-4 mt-10 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:py-[10vh]">
          <Reveal>
            <p className="kicker mb-5 text-muted">{t("kicker")}</p>
            <h2 className="text-display">{t("title")}</h2>
            <p className="text-lead measure mt-6 text-muted">{t("intro")}</p>
          </Reveal>
          <Reveal className="mt-12 lg:mt-16">
            <Accordion items={t.raw("items")} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
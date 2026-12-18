import { getTranslations, setRequestLocale } from "next-intl/server";
import { MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import TextHero from "@/components/sections/shared/TextHero";
import StoryChapters from "@/components/sections/story/StoryChapters";
import PullQuote from "@/components/sections/story/PullQuote";
import Values from "@/components/sections/story/Values";
import Standards from "@/components/sections/story/Standards";
import ClosingBanner from "@/components/sections/shared/ClosingBanner";
import ImageReveal from "@/components/motion/ImageReveal";
import Parallax from "@/components/motion/Parallax";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Story" });
  return pageMetadata({ locale, path: "/our-story", title: t("meta.title"), description: t("meta.description") });
}

export default async function StoryPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Story");
  const nav = await getTranslations("Nav");

  return (
    <main>
      <TextHero kicker={t("hero.kicker")} lines={t.raw("hero.lines")} sub={t("hero.sub")}>
        <ImageReveal className="mt-[clamp(3rem,7vw,7rem)] aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]">
          <Parallax speed={8} className="absolute inset-0">
            <Media {...MEDIA.story.hero} sizes="100vw" priority />
          </Parallax>
        </ImageReveal>
      </TextHero>

      <StoryChapters chapters={t.raw("chapters")} image={MEDIA.story.chapter} dropCap={locale !== "ar"} />

      <PullQuote quote={t("quote.text")} by={t("quote.by")} />

      <Values kicker={t("values.kicker")} title={t("values.title")} items={t.raw("values.items")} />

      <Standards
        kicker={t("standards.kicker")}
        title={t("standards.title")}
        text={t("standards.text")}
        items={t.raw("standards.items")}
        media={MEDIA.story.standards}
      />

      <ClosingBanner
        title={t("closing")}
        media={MEDIA.closing}
        action={<Button href="/contact">{nav("requestCall")}</Button>}
      />

      <p className="bg-ink px-gutter py-4 text-center text-xs text-paper/40">{t("draft")}</p>
    </main>
  );
}
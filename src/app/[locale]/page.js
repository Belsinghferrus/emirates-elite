import { getTranslations, setRequestLocale } from "next-intl/server";
import { MEDIA } from "@/content/media";
import Hero from "@/components/sections/Hero";
import ServicesGroups from "@/components/sections/ServicesGroups";
import Marquee from "@/components/sections/Marquee";
import QuoteCarousel from "@/components/sections/QuoteCarousel";
import Button from "@/components/ui/Button";

export default async function HomePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Home");
  const nav = await getTranslations("Nav");
  const common = await getTranslations("Common");

  return (
    <main>
      <Hero
        eyebrow={t("hero.eyebrow")}
        lines={[t("hero.line1"), t("hero.line2"), t("hero.line3")]}
        sub={t("hero.sub")}
        media={MEDIA.homeHero}
        actions={
          <>
            <Button href="/contact">{nav("requestCall")}</Button>
            <Button href="/#services" variant="outline">{t("hero.cta2")}</Button>
          </>
        }
      />

      <ServicesGroups />

      <Marquee items={t.raw("marquee")} />

      <QuoteCarousel
        eyebrow={t("quotes.eyebrow")}
        by={t("quotes.by")}
        quotes={t.raw("quotes.items")}
        labels={{ prev: common("previous"), next: common("next") }}
        floats={MEDIA.quoteFloats}
      />

      {/* 5B and 5C sections go here */}
    </main>
  );
}
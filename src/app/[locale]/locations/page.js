import { getTranslations, setRequestLocale } from "next-intl/server";
import { LOCATIONS, HERO_CLOCKS } from "@/content/locations";
import { MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import TextHero from "@/components/sections/shared/TextHero";
import CityExplorer from "@/components/sections/locations/CityExplorer";
import Marquee from "@/components/sections/home/Marquee";
import ClosingBanner from "@/components/sections/shared/ClosingBanner";
import Reveal from "@/components/motion/Reveal";
import LocalTime from "@/components/ui/LocalTime";
import Button from "@/components/ui/Button";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Locations" });
  return pageMetadata({ locale, path: "/locations", title: t("meta.title"), description: t("meta.description") });
}

export default async function LocationsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Locations");
  const home = await getTranslations("Home");
  const nav = await getTranslations("Nav");

  const cities = LOCATIONS.map((l) => ({
    ...l,
    name: t(`cities.${l.id}.name`),
    role: t(`cities.${l.id}.role`),
    text: t(`cities.${l.id}.text`),
    services: t(`cities.${l.id}.services`),
    media: MEDIA.locations[l.id],
  }));

  return (
    <main>
      <TextHero kicker={t("hero.kicker")} lines={t.raw("hero.lines")} sub={t("hero.sub")}>
        {/* Live clocks */}
        <Reveal stagger={0.08} className="mt-[clamp(3rem,7vw,6rem)] grid grid-cols-2 border-t border-paper/15 md:grid-cols-4">
          {HERO_CLOCKS.map((id, i) => {
            const city = LOCATIONS.find((l) => l.id === id);
            return (
              <div key={id} className={`py-6 md:py-8 ${i % 2 === 0 ? "border-e border-paper/15 md:pe-6" : "ps-6 md:pe-6"} ${i === 2 ? "border-t border-paper/15 md:border-t-0" : ""} ${i === 3 ? "border-t border-paper/15 md:border-t-0" : ""} md:border-e md:ps-6 md:first:ps-0 md:last:border-e-0`}>
                <p className="kicker text-paper/50">{t(`cities.${id}.name`)}</p>
                <LocalTime tz={city.tz} className="mt-3 block font-display text-[clamp(2rem,1.4rem+2.2vw,3.5rem)] leading-none" />
              </div>
            );
          })}
        </Reveal>
      </TextHero>

      <section className="band bg-paper text-ink">
        <CityExplorer
          cities={cities}
          types={{ office: t("types.office"), partner: t("types.partner") }}
          labels={{ localTime: t("labels.localTime"), services: t("labels.services"), enquire: t("labels.enquire") }}
        />
        <p className="mt-12 text-xs text-muted">{t("sample")}</p>
      </section>

      <Marquee items={home.raw("marquee")} tone="dark" />

      <ClosingBanner
        title={t("closing")}
        media={MEDIA.closing}
        action={<Button href="/contact">{nav("requestCall")}</Button>}
      />
    </main>
  );
}
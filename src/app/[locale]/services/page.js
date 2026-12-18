import { getTranslations, setRequestLocale } from "next-intl/server";
import { SERVICES, SERVICE_GROUPS, serviceHref } from "@/content/services";
import { MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import TextHero from "@/components/sections/shared/TextHero";
import ServiceIndex from "@/components/sections/services/ServiceIndex";
import Steps from "@/components/sections/shared/Steps";
import ContactBlock from "@/components/sections/shared/ContactBlock";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ServicesIndex" });
  return pageMetadata({ locale, path: "/services", title: t("meta.title"), description: t("meta.description") });
}

export default async function ServicesIndexPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ServicesIndex");
  const nav = await getTranslations("Nav");
  const ts = await getTranslations("Services");
  const tSteps = await getTranslations("Steps");

  const items = SERVICES.map((s) => ({
    slug: s.slug,
    group: s.group,
    groupLabel: nav(s.group),
    href: serviceHref(s.slug),
    name: ts(`${s.slug}.name`),
    short: ts(`${s.slug}.short`),
    media: MEDIA.services[s.slug],
  }));
  const groups = SERVICE_GROUPS.map((g) => ({ id: g.id, label: nav(g.id) }));

  return (
    <main>
      <TextHero kicker={t("hero.kicker")} lines={t.raw("hero.lines")} sub={t("hero.sub")} />

      <section className="band bg-paper text-ink">
        <ServiceIndex items={items} groups={groups} />
      </section>

      <Steps kicker={tSteps("kicker")} title={tSteps("title")} steps={tSteps.raw("items")} />

      <ContactBlock />
    </main>
  );
}
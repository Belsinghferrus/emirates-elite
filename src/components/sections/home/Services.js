import { getTranslations } from "next-intl/server";
import { SERVICE_GROUPS, serviceHref } from "@/content/services";
import { MEDIA } from "@/content/media";
import Reveal from "@/components/motion/Reveal";
import ServicesShowcase from "./ServicesShowcase";

export default async function Services() {
  const t = await getTranslations("Home.services");
  const nav = await getTranslations("Nav");
  const ts = await getTranslations("Services");

  const items = SERVICE_GROUPS.flatMap((g) =>
    g.services.map((slug) => ({
      slug,
      group: g.id,
      groupLabel: nav(g.id),
      name: ts(`${slug}.name`),
      short: ts(`${slug}.short`),
      href: serviceHref(slug),
      media: MEDIA.services[slug],
    }))
  );

  return (
    <section id="services" className="band bg-ink text-paper">
      <div className="grid-site mb-[clamp(3rem,7vw,7rem)] items-end">
        <Reveal className="col-span-4 md:col-span-5 lg:col-span-6">
          <p className="kicker mb-5 text-paper/55">{t("eyebrow")}</p>
          <h2 className="text-display">{t("title")}</h2>
        </Reveal>
        <Reveal className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-8">
          <p className="text-lead measure text-paper/65">{t("intro")}</p>
        </Reveal>
      </div>

      <ServicesShowcase items={items} />
    </section>
  );
}
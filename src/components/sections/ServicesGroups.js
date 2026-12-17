import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SERVICE_GROUPS, serviceHref } from "@/content/services";
import { MEDIA } from "@/content/media";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";

export default async function ServicesGroups() {
  const t = await getTranslations("Home.services");
  const nav = await getTranslations("Nav");
  const ts = await getTranslations("Services");

  return (
    <section id="services" className="band bg-mist text-ink">
      {/* Section intro */}
      <div className="grid-site mb-[clamp(3rem,7vw,7rem)] items-end">
        <Reveal className="col-span-4 md:col-span-4 lg:col-span-6">
          <p className="kicker mb-5 text-muted">{t("eyebrow")}</p>
          <h2 className="text-display">{t("title")}</h2>
        </Reveal>
        <Reveal className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
          <p className="text-lead measure text-muted">{t("intro")}</p>
        </Reveal>
      </div>

      {/* Groups */}
      {SERVICE_GROUPS.map((g, i) => {
        const flip = i % 2 === 1;
        return (
          <div key={g.id} className="grid-site items-center border-t border-line py-[clamp(2.5rem,5vw,5rem)]">
            <ImageReveal
              arch
              className={`col-span-2 aspect-[4/5] md:col-span-3 lg:col-span-4 ${flip ? "lg:order-2 lg:col-start-9" : ""}`}
            >
              <div className="absolute inset-0">
                <Media {...MEDIA.groups[g.id]} sizes="(min-width: 1024px) 30vw, 50vw" />
              </div>
            </ImageReveal>

            <Reveal className={`col-span-4 md:col-span-5 lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-2" : "lg:col-start-6"}`}>
              <p className="eyebrow mb-3 text-muted">{nav(`intro.${g.id}`)}</p>
              <h3 className="text-display mb-6 lg:mb-8">{nav(g.id)}</h3>
              <ul>
                {g.services.map((s) => (
                  <li key={s}>
                    <Link
                      href={serviceHref(s)}
                      className="group flex items-center justify-between gap-6 border-b border-line py-5 transition-[padding] duration-500 ease-lux hover:ps-3"
                    >
                      <span>
                        <span className="block font-display text-title">{ts(`${s}.name`)}</span>
                        <span className="mt-1 block text-sm text-muted">{ts(`${s}.short`)}</span>
                      </span>
                      <ArrowIcon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        );
      })}
    </section>
  );
}
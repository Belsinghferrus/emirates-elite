import { getTranslations } from "next-intl/server";
import { DESTINATIONS, LOCATIONS, ROUTES } from "@/content/locations";
import { SITE } from "@/content/site";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { ChatIcon, PhoneIcon, MailIcon } from "@/components/ui/Icons";
import Globe from "./Globe";

export default async function Presence() {
  const t = await getTranslations("Presence");
  const tl = await getTranslations("Locations");

  const cities = LOCATIONS.map((l) => ({ id: l.id, coords: l.coords, name: tl(`cities.${l.id}.name`) }));
  const destinations = DESTINATIONS.map((d) => ({ id: d.id, coords: d.coords, name: t(`destinations.${d.id}`) }));



  const channels = [
    { label: t("channels.whatsapp"), href: SITE.whatsapp, Icon: ChatIcon },
    { label: t("channels.call"), href: SITE.phone.href, Icon: PhoneIcon },
    { label: t("channels.email"), href: `mailto:${SITE.email}`, Icon: MailIcon },
  ];

  return (
    <section className="band overflow-hidden bg-ink text-paper">
      <div className="grid-site items-center">
        {/* Text */}
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <Reveal>
            <p className="kicker mb-6 text-paper/55">{t("kicker")}</p>
            <h2 className="text-display">
              <span className="block italic">{t("line1")}</span>
              <span className="block">{t("line2")}</span>
            </h2>
            <p className="text-lead measure mt-8 text-paper/75">{t("text")}</p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <Button href="/locations" className="w-full sm:w-auto">{t("cta")}</Button>
          </Reveal>

          <Reveal delay={0.25} className="mt-12 max-w-md">
            <div className="flex items-center gap-4 text-sm text-paper/50">
              <span className="h-px flex-1 bg-paper/15" />
              {t("channels.label")}
              <span className="h-px flex-1 bg-paper/15" />
            </div>
            <ul className="mt-6 flex flex-wrap justify-between gap-4">
              {channels.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    rel={href.startsWith("http") ? "noopener" : undefined}
                    className="flex min-h-11 items-center gap-3 text-paper/85 transition-colors hover:text-paper"
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Globe */}
        <div className="col-span-4 mt-16 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-7 lg:mt-0">
          <Globe cities={cities} destinations={destinations} routes={ROUTES} ariaLabel={t("aria")} hint={t("hint")} />        </div>
      </div>
    </section>
  );
}
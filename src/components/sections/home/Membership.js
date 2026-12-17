import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MEDIA } from "@/content/media";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";

export default async function Membership() {
  const t = await getTranslations("Home.membership");

  return (
    <section className="band bg-paper text-ink">
      <div className="grid-site mb-[clamp(3rem,6vw,6rem)] items-end">
        <Reveal className="col-span-4 md:col-span-6 lg:col-span-7">
          <p className="kicker mb-5 text-muted">{t("kicker")}</p>
          <h2 className="text-display max-w-[20ch]">{t("title")}</h2>
        </Reveal>
        <Reveal className="col-span-4 md:col-span-2 lg:col-span-3 lg:col-start-10 lg:justify-self-end">
          <Button href="/membership" variant="outlineDark">{t("cta")}</Button>
        </Reveal>
      </div>

      <Reveal stagger={0.12} className="flex flex-col gap-[var(--gap)] lg:h-[78svh] lg:min-h-[36rem] lg:flex-row">
        {["private", "corporate"].map((key) => (
          <Link
            key={key}
            href="/membership"
            className="group relative isolate flex min-h-[32rem] flex-col justify-end overflow-hidden p-[clamp(1.5rem,3vw,3rem)] text-paper transition-[flex-grow] duration-700 ease-lux lg:min-h-0 lg:flex-1 lg:hover:flex-[1.6] lg:focus-visible:flex-[1.6]"
          >
            <div className="absolute inset-0 -z-20 transition-transform duration-[1.4s] ease-lux group-hover:scale-105">
              <Media {...MEDIA.membership[key]} sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/5" />

            <p className="kicker text-paper/70">{t("kicker")}</p>
            <h3 className="mt-3 text-display">{t(`${key}.title`)}</h3>
            <p className="mt-4 max-w-[40ch] text-paper/80">{t(`${key}.text`)}</p>

            <ul className="mt-6 grid gap-2 overflow-hidden text-sm text-paper/85 lg:max-h-0 lg:opacity-0 lg:transition-all lg:duration-700 lg:ease-lux lg:group-hover:max-h-60 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-60 lg:group-focus-visible:opacity-100">
              {t.raw(`${key}.points`).map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-paper" />
                  {p}
                </li>
              ))}
            </ul>

            <span className="mt-8 inline-flex items-center gap-3 text-sm">
              {t("tileCta")}
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
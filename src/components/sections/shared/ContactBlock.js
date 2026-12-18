import { getTranslations } from "next-intl/server";
import { SERVICES } from "@/content/services";
import { MEDIA } from "@/content/media";
import { SITE } from "@/content/site";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import { ArrowIcon } from "@/components/ui/Icons";
import EnquiryForm from "./EnquiryForm";
import { getEnquiryOptions } from "@/lib/enquiryOptions";


export default async function ContactBlock({ id = "enquire", defaultService = "" }) {
    const t = await getTranslations("ContactBlock");
    const options = await getEnquiryOptions();
    const rows = [
        { label: t("phone"), value: <a href={SITE.phone.href} dir="ltr">{SITE.phone.display}</a> },
        { label: t("email"), value: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> },
        { label: t("hours"), value: t("hoursValue") },
    ];

    return (
        <section id={id} className="relative isolate overflow-hidden bg-ink text-paper">
            <Parallax speed={8} className="absolute inset-0 -z-20">
                <Media {...MEDIA.contact} sizes="100vw" />
            </Parallax>
            <div className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-linear-to-r lg:from-ink/95 lg:via-ink/75 lg:to-ink/40 lg:rtl:bg-linear-to-l" />

            <div className="band grid-site items-start">
                <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
                    <p className="kicker mb-5 text-paper/60">{t("kicker")}</p>
                    <h2 className="text-display max-w-[16ch]">{t("title")}</h2>
                    <p className="text-lead measure mt-6 text-paper/75">{t("promise")}</p>

                    <dl className="mt-10 grid gap-5">
                        {rows.map((r) => (
                            <div key={r.label} className="border-t border-paper/15 pt-4">
                                <dt className="text-sm text-paper/55">{r.label}</dt>
                                <dd className="mt-1 text-lg">{r.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <a href={SITE.whatsapp} rel="noopener" className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-paper/50 pb-1">
                        {t("whatsapp")}
                        <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </a>
                    <p className="mt-6 text-xs text-paper/40">{t("sample")}</p>
                </Reveal>

                <Reveal y={60} delay={0.15} className="col-span-4 mt-12 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0">
                    <div className="bg-paper p-[clamp(1.5rem,3vw,3rem)] text-ink">
                        <EnquiryForm options={options} defaultService={defaultService} />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
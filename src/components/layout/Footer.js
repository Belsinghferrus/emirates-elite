import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Logo from "@/components/ui/Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import { SERVICE_GROUPS, serviceHref } from "@/content/services";
import { ArrowIcon } from "@/components/ui/Icons";
import { SITE, FEATURES } from "@/content/site";


export default async function Footer() {
    const t = await getTranslations("Footer");
    const nav = await getTranslations("Nav");
    const ts = await getTranslations("Services");
    const year = process.env.BUILD_YEAR;

    const linkCls = "inline-flex min-h-9 items-center text-paper/65 transition-colors hover:text-paper";

    return (
        <footer className="band border-t border-paper/10 bg-ink pb-[max(2.5rem,env(safe-area-inset-bottom))]">
            {/* Top: brand and call to action */}
            <div className="grid-site items-end border-b border-paper/10 pb-[clamp(3rem,6vw,5rem)]">
                <div className="col-span-4 md:col-span-5 lg:col-span-6">
                    <Logo className="w-56 sm:w-64 lg:w-80" />
                    <p className="eyebrow mt-8 max-w-[24ch] text-paper/80">{t("tagline")}</p>
                </div>
                <div className="col-span-4 md:col-span-3 lg:col-span-6 lg:justify-self-end">
                    <Link href="/contact"
                        className="group inline-flex min-h-12 items-center gap-3 border border-paper/50 px-6 transition-colors hover:bg-paper hover:text-ink">
                        {nav("requestCall")}
                        <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </Link>
                </div>
            </div>

            {/* Link columns */}
            <div className="grid-site pt-[clamp(3rem,6vw,5rem)]">
                {SERVICE_GROUPS.map((g) => (
                    <div key={g.id} className="col-span-2 md:col-span-2 lg:col-span-2">
                        <p className="kicker mb-5 text-muted-dark">{nav(g.id)}</p>
                        <ul className="space-y-1">
                            {g.services.map((s) => (
                                <li key={s}><Link href={serviceHref(s)} className={linkCls}>{ts(`${s}.name`)}</Link></li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div className="col-span-2 md:col-span-2 lg:col-span-2">
                    <p className="kicker mb-5 text-muted-dark">{t("about")}</p>
                    <ul className="space-y-1">
                        <li><Link href="/our-story" className={linkCls}>{nav("ourStory")}</Link></li>
                        <li><Link href="/membership" className={linkCls}>{nav("membership")}</Link></li>
                        <li><Link href="/locations" className={linkCls}>{nav("locations")}</Link></li>
                        {FEATURES.journal && (
                            <li><Link href="/journal" className={linkCls}>{nav("journal")}</Link></li>
                        )}                        <li><Link href="/careers" className={linkCls}>{t("careers")}</Link></li>
                    </ul>
                </div>

                <div className="col-span-2 md:col-span-2 lg:col-span-2">
                    <p className="kicker mb-5 text-muted-dark">{t("contact")}</p>
                    <ul className="space-y-1">
                        <li><a href={SITE.phone.href} className={linkCls} dir="ltr">{SITE.phone.display}</a></li>
                        <li><a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a></li>
                        <li><a href={SITE.whatsapp} className={linkCls} rel="noopener">WhatsApp</a></li>
                        <li><a href={SITE.social.instagram} className={linkCls} rel="noopener">Instagram</a></li>
                        <li><a href={SITE.social.linkedin} className={linkCls} rel="noopener">LinkedIn</a></li>

                    </ul>
                    <p className="mt-4 text-xs text-paper/35">{t("sample")}</p>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-6 border-t border-paper/10 pt-8 text-sm text-paper/45 md:flex-row md:items-center md:justify-between">
                <p>{t("rights", { year })}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href="/privacy" className="hover:text-paper">{t("privacy")}</Link>
                    <Link href="/terms" className="hover:text-paper">{t("terms")}</Link>
                    <LanguageSwitcher />
                </div>
            </div>
        </footer>
    );
}
import { getTranslations, setRequestLocale } from "next-intl/server";
import { MEDIA } from "@/content/media";

import HomeHero from "@/components/sections/home/HomeHero";
import Intro from "@/components/sections/home/Intro";
import Services from "@/components/sections/home/Services";
import Marquee from "@/components/sections/home/Marquee";
import Quotes from "@/components/sections/home/Quotes";
import Why from "@/components/sections/home/Why";
import Lifestyle from "@/components/sections/home/Lifestyle";
import Experience from "@/components/sections/home/Experience";
import Membership from "@/components/sections/home/Membership";
import Journal from "@/components/sections/home/Journal";
import Steps from "@/components/sections/shared/Steps";
import ContactBlock from "@/components/sections/shared/ContactBlock";
import ClosingBanner from "@/components/sections/shared/ClosingBanner";
import Button from "@/components/ui/Button";
import { FEATURES } from "@/content/site";
import Presence from "@/components/sections/home/Presence";

export default async function HomePage({ params }) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations("Home");
    const nav = await getTranslations("Nav");
    const common = await getTranslations("Common");
    const tSteps = await getTranslations("Steps");

    return (
        <main>
            <HomeHero
                eyebrow={t("hero.eyebrow")}
                lines={[t("hero.line1"), t("hero.line2"), t("hero.line3")]}
                sub={t("hero.sub")}
                meta={t("hero.meta")}
                scrollLabel={t("hero.scroll")}
                media={MEDIA.homeHero}
                actions={
                    <>
                        <Button href="/contact">{nav("requestCall")}</Button>
                        <Button href="/#services" variant="outline">{t("hero.cta2")}</Button>
                    </>
                }
            />

            <Intro
                kicker={t("intro.kicker")}
                text={t("intro.text")}
                cta={<Button href="/our-story" variant="outlineDark">{t("intro.cta")}</Button>}
            />

            <Services />

            <Marquee items={t.raw("marquee")} />

            {/* <Quotes
        eyebrow={t("quotes.eyebrow")}
        by={t("quotes.by")}
        quotes={t.raw("quotes.items")}
        labels={{ prev: common("previous"), next: common("next") }}
        floats={MEDIA.quoteFloats}
      /> */}

            <Presence />

            <Why />

            <Lifestyle
                kicker={t("lifestyle.kicker")}
                title={t("lifestyle.title")}
                text={t("lifestyle.text")}
                items={t.raw("lifestyle.items")}
                media={MEDIA.lifestyle}
                cta={<Button href="/services/lifestyle-concierge" variant="outline">{t("lifestyle.cta")}</Button>}
            />

            <Experience
                kicker={t("experience.kicker")}
                title={t("experience.title")}
                text={t("experience.text")}
                captions={t.raw("experience.items")}
                media={MEDIA.experience}
            />

            <Steps kicker={tSteps("kicker")} title={tSteps("title")} steps={tSteps.raw("items")} />

            <Membership />

            {FEATURES.journal && <Journal />}

            <ContactBlock />

            <ClosingBanner
                title={t("closing.title")}
                media={MEDIA.closing}
                action={<Button href="/contact">{nav("requestCall")}</Button>}
            />
        </main>
    );
}
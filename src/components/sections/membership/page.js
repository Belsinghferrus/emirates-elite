import { getTranslations, setRequestLocale } from "next-intl/server";
import { MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import SplitHero from "@/components/sections/shared/SplitHero";
import TierCompare from "@/components/sections/membership/TierCompare";
import Benefits from "@/components/sections/membership/Benefits";
import Faq from "@/components/sections/shared/Faq";
import ContactBlock from "@/components/sections/shared/ContactBlock";
import Button from "@/components/ui/Button";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MembershipPage" });
  return pageMetadata({ locale, path: "/membership", title: t("meta.title"), description: t("meta.description") });
}

export default async function MembershipPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("MembershipPage");

  return (
    <main>
      <SplitHero
        kicker={t("hero.kicker")}
        lines={t.raw("hero.lines")}
        sub={t("hero.sub")}
        media={MEDIA.membershipHero}
        actions={<Button href="#enquire">{t("hero.cta")}</Button>}
      />

      <TierCompare
        kicker={t("tiers.kicker")}
        title={t("tiers.title")}
        tiers={{ private: t.raw("tiers.private"), corporate: t.raw("tiers.corporate") }}
        rows={t.raw("tiers.rows")}
        labels={t.raw("tiers.labels")}
      />

      <Benefits kicker={t("benefits.kicker")} title={t("benefits.title")} items={t.raw("benefits.items")} />

      <Faq kicker={t("faq.kicker")} title={t("faq.title")} items={t.raw("faq.items")} />

      <ContactBlock defaultService="membership" />
    </main>
  );
}
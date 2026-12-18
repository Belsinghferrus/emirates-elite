import { getTranslations, setRequestLocale } from "next-intl/server";
import { SITE } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getEnquiryOptions } from "@/lib/enquiryOptions";
import ContactDirect from "@/components/sections/contact/ContactDirect";
import Offices from "@/components/sections/contact/Offices";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage" });
  return pageMetadata({ locale, path: "/contact", title: t("meta.title"), description: t("meta.description") });
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ContactPage");
  const options = await getEnquiryOptions();

  const channels = [
    { label: t("channels.call"), value: SITE.phone.display, href: SITE.phone.href, ltr: true },
    { label: t("channels.whatsapp"), value: t("channels.whatsappValue"), href: SITE.whatsapp },
    { label: t("channels.email"), value: SITE.email, href: `mailto:${SITE.email}` },
  ];

  const others = [
    { label: t("other.press"), email: SITE.emails.press },
    { label: t("other.careers"), email: SITE.emails.careers },
    { label: t("other.partners"), email: SITE.emails.partners },
  ];

  return (
    <main>
      <ContactDirect
        kicker={t("hero.kicker")}
        lines={t.raw("hero.lines")}
        sub={t("hero.sub")}
        channels={channels}
        hours={t("hours")}
        options={options}
      />
      <Offices
        kicker={t("offices.kicker")}
        title={t("offices.title")}
        offices={t.raw("offices.items")}
        mapsLabel={t("offices.maps")}
        otherKicker={t("other.kicker")}
        others={others}
        sample={t("sample")}
      />
    </main>
  );
}
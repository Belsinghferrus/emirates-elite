import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SERVICES, getService, getRelated, serviceHref } from "@/content/services";
import { MEDIA, serviceGallery } from "@/content/media";
import { SITE } from "@/content/site";

import PageHero from "@/components/sections/shared/PageHero";
import ServiceIntro from "@/components/sections/service/ServiceIntro";
import ServiceFeatures from "@/components/sections/service/ServiceFeatures";
import ServiceGallery from "@/components/sections/service/ServiceGallery";
import Faq from "@/components/sections/shared/Faq";
import Steps from "@/components/sections/shared/Steps";
import RelatedServices from "@/components/sections/shared/RelatedServices";
import ContactBlock from "@/components/sections/shared/ContactBlock";
import Button from "@/components/ui/Button";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Only the 10 known services exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const data = getService(locale, slug);
  if (!data) return {};
  const ts = await getTranslations({ locale, namespace: "Services" });
  const path = `/services/${slug}`;

  return {
    title: ts(`${slug}.name`),
    description: data.seo,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: { title: ts(`${slug}.name`), description: data.seo, url: `/${locale}${path}` },
  };
}

export default async function ServicePage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const data = getService(locale, slug);
  if (!data) notFound();

  const t = await getTranslations("ServicePage");
  const ts = await getTranslations("Services");
  const nav = await getTranslations("Nav");
  const tSteps = await getTranslations("Steps");
  const name = ts(`${slug}.name`);

  const related = getRelated(slug).map((s) => ({
    slug: s.slug,
    href: serviceHref(s.slug),
    name: ts(`${s.slug}.name`),
    short: ts(`${s.slug}.short`),
    groupLabel: nav(s.group),
    media: MEDIA.services[s.slug],
  }));

  // Structured data: Service + FAQ + breadcrumbs
  const url = `${SITE_URL}/${locale}/services/${slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description: data.seo,
      serviceType: name,
      provider: { "@type": "Organization", name: "Emirates Elite", url: SITE_URL },
      areaServed: ["AE", "SA", "QA"],
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("home"), item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow={nav(data.group)}
        lines={data.lines}
        sub={data.lead}
        media={MEDIA.services[slug]}
        actions={
          <>
            <Button href="#enquire">{nav("requestCall")}</Button>
            <Button href={SITE.whatsapp} variant="outline">{t("whatsapp")}</Button>
          </>
        }
      />

      <ServiceIntro statement={data.statement} body={data.body} />

      <ServiceFeatures
        kicker={t("includedKicker")}
        title={t("included")}
        text={ts(`${slug}.short`)}
        features={data.features}
      />

      <ServiceGallery media={serviceGallery(slug)} />

      <Faq kicker={t("faqKicker")} title={t("faq")} items={data.faq} />

      <Steps kicker={tSteps("kicker")} title={tSteps("title")} steps={tSteps.raw("items")} />

      <RelatedServices kicker={t("relatedKicker")} title={t("related")} items={related} />

      <ContactBlock defaultService={slug} />
    </main>
  );
}
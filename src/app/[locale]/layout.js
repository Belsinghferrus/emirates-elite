import "../globals.css";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, getDir, localeMeta } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Intro from "@/components/layout/Intro";


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Runs before first paint: decides whether to show the intro, so there's no flash
const introScript = `
try {
  var h = document.documentElement;
  if (sessionStorage.getItem('ee-intro') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    h.classList.add('intro-skip');
  } else {
    h.classList.add('intro-active');
  }
} catch (e) {}
`;


export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
export const viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#0a0a0a",
  };

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s | ${t("brand")}` },
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      siteName: t("brand"),
      locale: localeMeta[locale].og,
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Allows static rendering of every page under this layout
  setRequestLocale(locale);

  return (
    <html lang={locale} dir={getDir(locale)} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <NextIntlClientProvider>
          <SmoothScroll>
            <Intro />
            <Header />
            {children}
            <Footer />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
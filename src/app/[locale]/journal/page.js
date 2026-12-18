import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { getPosts } from "@/content/journal";
import { MEDIA } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import JournalFeature from "@/components/sections/journal/JournalFeature";
import JournalGrid from "@/components/sections/journal/JournalGrid";
import ClosingBanner from "@/components/sections/shared/ClosingBanner";
import Button from "@/components/ui/Button";
import { notFound } from "next/navigation";
import { FEATURES } from "@/content/site";



export async function generateMetadata({ params }) {
    if (!FEATURES.journal) notFound();
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "JournalPage" });
  return pageMetadata({ locale, path: "/journal", title: t("meta.title"), description: t("meta.description") });
}

export default async function JournalPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("JournalPage");
  const tj = await getTranslations("Journal");
  const nav = await getTranslations("Nav");
  const format = await getFormatter();

  const meta = (p) =>
    `${tj(`categories.${p.category}`)} · ${format.dateTime(new Date(p.date), { dateStyle: "medium", timeZone: "UTC" })} · ${t("minutes", { count: p.minutes })}`;

  const [feature, ...rest] = getPosts(locale).map((p) => ({ ...p, meta: meta(p) }));
  const categories = ["stories", "guides", "news"].map((id) => ({ id, label: tj(`categories.${id}`) }));

  return (
    <main>
      <JournalFeature post={feature} meta={feature.meta} kicker={t("featured")} cta={t("readMore")} />

      <section className="band bg-paper text-ink">
        <div className="mb-[clamp(2.5rem,5vw,4rem)]">
          <p className="kicker mb-5 text-muted">{t("hero.kicker")}</p>
          <h2 className="text-display max-w-[18ch]">{t("hero.title")}</h2>
        </div>
        <JournalGrid posts={rest} categories={categories} labels={{ all: t("all"), filter: t("filter") }} />
        <p className="mt-16 text-xs text-muted">{tj("sample")}</p>
      </section>

      <ClosingBanner title={t("closing")} media={MEDIA.closing} action={<Button href="/contact">{nav("requestCall")}</Button>} />
    </main>
  );
}
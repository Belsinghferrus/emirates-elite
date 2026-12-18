import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { POSTS, getPost, getPosts, loadPostBody } from "@/content/journal";
import { SITE } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { Link } from "@/i18n/navigation";
import ArticleHeader from "@/components/sections/journal/ArticleHeader";
import ShareLinks from "@/components/sections/journal/ShareLinks";
import ImageReveal from "@/components/motion/ImageReveal";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import { FEATURES } from "@/content/site";

export function generateStaticParams() {
    return FEATURES.journal ? POSTS.map((p) => ({ slug: p.slug })) : [];
  }

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = getPost(locale, slug);
  if (!post) return {};
  const base = pageMetadata({ locale, path: `/journal/${slug}`, title: post.title, description: post.excerpt });
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: post.date } };
}

export default async function ArticlePage({ params }) {
    if (!FEATURES.journal) notFound();
    
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = getPost(locale, slug);
  if (!post) notFound();
  const body = await loadPostBody(slug, locale);
  if (!body) notFound();
  const { Body, fallback } = body;

  const t = await getTranslations("JournalPage");
  const tj = await getTranslations("Journal");
  const format = await getFormatter();
  const meta = (p) =>
    `${tj(`categories.${p.category}`)} · ${format.dateTime(new Date(p.date), { dateStyle: "medium", timeZone: "UTC" })} · ${t("minutes", { count: p.minutes })}`;

  const url = `${SITE.url}/${locale}/journal/${slug}`;
  const related = getPosts(locale).filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      inLanguage: locale,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "Emirates Elite" },
      publisher: { "@type": "Organization", name: "Emirates Elite", url: SITE.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("meta.title"), item: `${SITE.url}/${locale}/journal` },
        { "@type": "ListItem", position: 2, name: post.title, item: url },
      ],
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <ArticleHeader meta={meta(post)} title={post.title} excerpt={post.excerpt} backLabel={t("back")} />

      {/* Cover overlapping into the article */}
      <div className="px-gutter relative bg-ink">
        <div className="relative z-10 -mb-[clamp(3rem,8vw,8rem)]">
          <ImageReveal className="aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]">
            <Parallax speed={6} className="absolute inset-0">
              <Media {...post.cover} sizes="100vw" priority />
            </Parallax>
          </ImageReveal>
        </div>
      </div>

      <section className="px-gutter bg-paper pb-[var(--band-y)] pt-[calc(clamp(3rem,8vw,8rem)+clamp(3rem,6vw,5rem))] text-ink">
        <div className="grid-site lg:items-start">
          <aside className="col-span-4 mb-10 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+5vh)] lg:col-span-2 lg:mb-0">
            <ShareLinks url={url} title={post.title} labels={t.raw("share")} />
          </aside>

          <article className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-4">
            {fallback && (
              <p className="mb-10 border border-line px-5 py-4 text-sm text-muted">{t("fallback")}</p>
            )}
            <div dir={fallback ? "ltr" : undefined} lang={fallback ? "en" : undefined}>
              <Body />
            </div>
            <p className="mt-12 border-t border-line pt-6 text-xs text-muted">{tj("sample")}</p>
          </article>
        </div>
      </section>

      {/* Read next */}
      <section className="band bg-mist text-ink">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-display">{t("readNext")}</h2>
          <Link href="/journal" className="text-sm underline underline-offset-4">{t("back")}</Link>
        </Reveal>
        <Reveal stagger={0.12} className="grid gap-x-[var(--gap)] gap-y-14 md:grid-cols-2">
          {related.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-lux group-hover:scale-105">
                  <Media {...p.cover} sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              </div>
              <p className="kicker mt-6 text-muted">{meta(p)}</p>
              <h3 className="mt-3 max-w-[26ch] text-title">{p.title}</h3>
            </Link>
          ))}
        </Reveal>
      </section>
    </main>
  );
}
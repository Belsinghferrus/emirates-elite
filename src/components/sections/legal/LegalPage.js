import { getTranslations } from "next-intl/server";
import { SITE } from "@/content/site";
import Reveal from "@/components/motion/Reveal";
import LegalToc from "./LegalToc";

export default async function LegalPage({ doc }) {
  const t = await getTranslations("Legal");
  const sections = t.raw(`${doc}.sections`);

  return (
    <main>
      <section className="px-gutter bg-ink pb-[clamp(3rem,6vw,5rem)] pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))] text-paper">
        <Reveal>
          <p className="kicker mb-6 text-paper/55">{t("kicker")}</p>
          <h1 className="text-display">{t(`${doc}.title`)}</h1>
          <p className="mt-6 text-sm text-paper/55">{t("updated", { date: t(`${doc}.updated`) })}</p>
          <p className="mt-8 max-w-2xl border border-paper/25 px-5 py-4 text-sm text-paper/80">{t("templateNotice")}</p>
        </Reveal>
      </section>

      <section className="band bg-paper text-ink">
        <div className="grid-site lg:items-start">
          <div className="col-span-4 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+5vh)] lg:col-span-3">
            <LegalToc items={sections.map((s) => ({ id: s.id, title: s.title }))} label={t("toc")} />
          </div>

          <article className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-5">
            <p className="text-lead mb-14 text-ink/80">{t(`${doc}.intro`)}</p>
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-[calc(var(--header-h)+2rem)] border-t border-line py-10">
                <h2 className="text-title">{s.title}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="measure mt-4 text-muted">{p}</p>
                ))}
              </section>
            ))}
            <p className="border-t border-line pt-10 text-muted">
              {t("questions")}{" "}
              <a href={`mailto:${SITE.email}`} className="text-ink underline">{SITE.email}</a>
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
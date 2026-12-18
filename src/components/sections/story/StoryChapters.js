import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Media from "@/components/ui/Media";

export default function StoryChapters({ chapters = [], image, dropCap = true }) {
  const cap =
    "first-letter:float-start first-letter:me-3 first-letter:font-display first-letter:text-[4.4em] first-letter:leading-[0.8] first-letter:text-ink";

  return (
    <section className="band bg-paper text-ink">
      {chapters.map((c, i) => (
        <article key={i} className="grid-site border-t border-line py-[clamp(3rem,6vw,6rem)] first:border-t-0 first:pt-0 lg:items-start">
          <Reveal className="col-span-4 mb-8 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+6vh)] lg:col-span-4 lg:mb-0">
            <p className="kicker mb-4 text-muted">{c.kicker}</p>
            <h2 className="text-display max-w-[14ch]">{c.title}</h2>
          </Reveal>

          <Reveal stagger={0.12} className="col-span-4 space-y-6 md:col-span-8 lg:col-span-6 lg:col-start-7">
            {c.body.map((p, j) => (
              <p key={j} className={`text-lead text-muted ${dropCap && i === 0 && j === 0 ? cap : ""}`}>
                {p}
              </p>
            ))}
            {i === 1 && image && (
              <ImageReveal className="!mt-12 aspect-[4/3]">
                <div className="absolute inset-0">
                  <Media {...image} sizes="(min-width: 1024px) 45vw, 100vw" />
                </div>
              </ImageReveal>
            )}
          </Reveal>
        </article>
      ))}
    </section>
  );
}
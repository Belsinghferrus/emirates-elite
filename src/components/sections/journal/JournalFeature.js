import { Link } from "@/i18n/navigation";
import Parallax from "@/components/motion/Parallax";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";
import Button from "@/components/ui/Button";

export default function JournalFeature({ post, meta, kicker, cta }) {
  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-ink text-paper">
      <Parallax speed={8} className="absolute inset-0 -z-20">
        <Media {...post.cover} sizes="100vw" priority />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/15" />

      <div className="px-gutter w-full pb-[clamp(3rem,9vh,7rem)] pt-[calc(var(--header-h)+4rem)]">
        <div className="grid-site">
          <div className="col-span-4 md:col-span-7 lg:col-span-8">
            <Reveal y={16}>
              <p className="kicker mb-6 text-paper/70">{kicker} · {meta}</p>
            </Reveal>
            <Link href={`/journal/${post.slug}`} className="block">
              <SplitLines as="h1" lines={[post.title]} className="text-hero max-w-[22ch]" />
            </Link>
            <Reveal delay={0.5}>
              <p className="text-lead measure mt-6 text-paper/75">{post.excerpt}</p>
            </Reveal>
            <Reveal delay={0.7} className="mt-8">
              <Button href={`/journal/${post.slug}`} variant="outline">{cta}</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
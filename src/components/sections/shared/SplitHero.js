import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import ImageReveal from "@/components/motion/ImageReveal";
import Parallax from "@/components/motion/Parallax";
import Media from "@/components/ui/Media";

export default function SplitHero({ kicker, lines = [], sub, actions, media = {} }) {
  return (
    <section className="grid bg-ink text-paper lg:min-h-svh lg:grid-cols-2">
      <div className="px-gutter order-2 flex flex-col justify-end pb-[clamp(3.5rem,9vh,7rem)] pt-12 lg:order-1 lg:pt-[calc(var(--header-h)+4rem)]">
        <Reveal y={16}>
          <p className="kicker mb-7 text-paper/60">{kicker}</p>
        </Reveal>
        <SplitLines lines={lines} className="text-hero measure-title" />
        {sub && (
          <Reveal delay={0.5}>
            <p className="text-lead measure mt-7 text-paper/75">{sub}</p>
          </Reveal>
        )}
        {actions && (
          <Reveal delay={0.7} className="mt-9 flex flex-col gap-3 sm:flex-row">
            {actions}
          </Reveal>
        )}
      </div>

      <div className="relative order-1 h-[62svh] lg:order-2 lg:h-auto">
        <div className="absolute inset-0">
          <ImageReveal className="h-full">
            <Parallax speed={8} className="absolute inset-0">
              <Media {...media} sizes="(min-width: 1024px) 50vw, 100vw" priority />
            </Parallax>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
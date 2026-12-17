import Parallax from "@/components/motion/Parallax";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";

export default function Hero({ eyebrow, lines = [], sub, actions, media = {}, size = "full" }) {
  const height = size === "full" ? "min-h-svh" : "min-h-[78svh] lg:min-h-[86svh]";

  return (
    <section className={`relative isolate flex items-end overflow-hidden ${height}`}>
      {/* Image with parallax */}
      <Parallax speed={8} className="absolute inset-0 -z-20">
        <Media {...media} sizes="100vw" priority />
      </Parallax>

      {/* Shading for legible text; mirrors in RTL */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/35 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/75 via-ink/25 to-transparent rtl:bg-linear-to-l" />

      <div className="px-gutter w-full pt-[calc(var(--header-h)+4rem)] pb-[clamp(3.5rem,10vh,8rem)]">
        <div className="grid-site">
          <div className="col-span-4 md:col-span-7 lg:col-span-8 xl:col-span-7">
            {eyebrow && (
              <Reveal y={20}>
                <p className="kicker mb-6 text-paper/70">{eyebrow}</p>
              </Reveal>
            )}
            <SplitLines lines={lines} className="text-hero measure-title" />
            {sub && (
              <Reveal delay={0.6} y={24}>
                <p className="text-lead measure mt-6 text-paper/80 lg:mt-8">{sub}</p>
              </Reveal>
            )}
            {actions && (
              <Reveal delay={0.8} y={24} className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
                {actions}
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* Scroll cue (tablet and up) */}
      <div aria-hidden="true" className="scroll-cue absolute bottom-8 end-[var(--gutter)] hidden h-16 w-px overflow-hidden bg-paper/25 md:block" />
    </section>
  );
}
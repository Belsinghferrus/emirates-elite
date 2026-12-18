import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";

export default function TextHero({ kicker, lines = [], sub, children }) {
  return (
    <section className="band bg-ink pt-[calc(var(--header-h)+clamp(4rem,10vw,9rem))] text-paper">
      <div className="grid-site items-end">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <Reveal y={16}>
            <p className="kicker mb-8 text-paper/60">{kicker}</p>
          </Reveal>
          <SplitLines lines={lines} className="text-[clamp(2.5rem,1.6rem+3.6vw,5.25rem)] leading-[1.03]" />
        </div>
        {sub && (
          <Reveal delay={0.5} className="col-span-4 mt-10 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-0">
            <p className="text-lead text-paper/70">{sub}</p>
          </Reveal>
        )}
      </div>
      {children}
    </section>
  );
}
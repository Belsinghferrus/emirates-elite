import Reveal from "@/components/motion/Reveal";

export default function ServiceIntro({ statement, body = [] }) {
  return (
    <section className="band bg-paper text-ink">
      <div className="grid-site gap-y-10">
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-6">
          <p className="max-w-[22ch] font-display text-[clamp(1.6rem,1.1rem+1.9vw,3rem)] leading-[1.2]">
            {statement}
          </p>
        </Reveal>
        <Reveal stagger={0.12} className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-3">
          {body.map((p, i) => (
            <p key={i} className="text-lead text-muted">{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
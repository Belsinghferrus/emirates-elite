import Reveal from "@/components/motion/Reveal";

export default function Benefits({ kicker, title, items = [] }) {
  return (
    <section className="band bg-ink text-paper">
      <div className="grid-site mb-[clamp(3rem,6vw,6rem)]">
        <Reveal className="col-span-4 md:col-span-6 lg:col-span-6">
          <p className="kicker mb-5 text-paper/55">{kicker}</p>
          <h2 className="text-display">{title}</h2>
        </Reveal>
      </div>
      <Reveal stagger={0.08} className="grid gap-x-[var(--gap)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b) => (
          <div key={b.title} className="border-t border-paper/15 pt-7">
            <h3 className="text-title">{b.title}</h3>
            <p className="mt-3 max-w-[34ch] text-paper/65">{b.text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
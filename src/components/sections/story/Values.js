import Reveal from "@/components/motion/Reveal";

export default function Values({ kicker, title, items = [] }) {
  return (
    <section className="band bg-mist text-ink">
      <Reveal className="mb-[clamp(3rem,6vw,6rem)]">
        <p className="kicker mb-5 text-muted">{kicker}</p>
        <h2 className="text-display max-w-[18ch]">{title}</h2>
      </Reveal>

      <Reveal stagger={0.08} className="grid border-t border-ink/15 md:grid-cols-2">
        {items.map((v, i) => (
          <div
            key={i}
            className={`group border-b border-ink/15 p-[clamp(1.75rem,3.5vw,3.5rem)] transition-colors duration-500 ease-lux hover:bg-ink hover:text-paper ${
              i % 2 === 0 ? "md:border-e" : ""
            }`}
          >
            <h3 className="text-[clamp(2.25rem,1.5rem+2.6vw,4.25rem)] leading-none">{v.title}</h3>
            <p className="mt-6 max-w-[32ch] text-muted transition-colors duration-500 group-hover:text-paper/70">{v.text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
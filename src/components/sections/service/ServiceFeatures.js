import Reveal from "@/components/motion/Reveal";

export default function ServiceFeatures({ kicker, title, text, features = [] }) {
  return (
    <section className="band bg-ink text-paper">
      <div className="grid-site lg:items-start">
        <div className="col-span-4 mb-12 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+6vh)] lg:col-span-4 lg:mb-0">
          <Reveal>
            <p className="kicker mb-5 text-paper/55">{kicker}</p>
            <h2 className="text-display">{title}</h2>
            {text && <p className="mt-6 max-w-[34ch] text-paper/60">{text}</p>}
          </Reveal>
        </div>

        <ul className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          {features.map((f, i) => (
            <Reveal
              as="li"
              key={i}
              className="grid gap-3 border-t border-paper/15 py-10 last:border-b md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-[var(--gap)] lg:py-14"
            >
              <h3 className="text-title">{f.title}</h3>
              <p className="text-paper/65 md:pt-1">{f.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
import Reveal from "@/components/motion/Reveal";
import Accordion from "@/components/ui/Accordion";

export default function Faq({ kicker, title, items = [] }) {
  return (
    <section className="band bg-mist text-ink">
      <div className="grid-site lg:items-start">
        <Reveal className="col-span-4 mb-10 md:col-span-8 lg:sticky lg:top-[calc(var(--header-h)+6vh)] lg:col-span-4 lg:mb-0">
          <p className="kicker mb-5 text-muted">{kicker}</p>
          <h2 className="text-display">{title}</h2>
        </Reveal>
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <Accordion items={items.map((f) => ({ title: f.q, text: f.a }))} />
        </Reveal>
      </div>
    </section>
  );
}
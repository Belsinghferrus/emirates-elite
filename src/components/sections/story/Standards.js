import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import Media from "@/components/ui/Media";

export default function Standards({ kicker, title, text, items = [], media = {} }) {
  return (
    <section className="relative isolate flex min-h-[90svh] items-end overflow-hidden bg-ink text-paper">
      <Parallax speed={10} className="absolute inset-0 -z-20">
        <Media {...media} sizes="100vw" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/80 via-ink/30 to-ink/10" />

      <div className="band flex w-full justify-end">
        <Reveal y={60} className="w-full max-w-xl bg-ink/85 p-[clamp(1.75rem,3.5vw,3.5rem)] backdrop-blur-md">
          <p className="kicker mb-5 text-paper/60">{kicker}</p>
          <h2 className="text-display">{title}</h2>
          <p className="mt-6 text-paper/70">{text}</p>
          <ul className="mt-8">
            {items.map((it) => (
              <li key={it} className="border-t border-paper/15 py-4">{it}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
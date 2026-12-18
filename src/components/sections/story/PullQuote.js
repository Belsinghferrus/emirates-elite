import Reveal from "@/components/motion/Reveal";

export default function PullQuote({ quote, by }) {
  return (
    <section className="band bg-paper text-center text-ink">
      <Reveal className="mx-auto max-w-5xl border-y border-line py-[clamp(3rem,7vw,7rem)]">
        <blockquote>
          <p className="mx-auto max-w-[24ch] font-display text-[clamp(1.75rem,1.2rem+2.4vw,3.5rem)] leading-[1.2]">
            {quote}
          </p>
          <footer className="kicker mt-8 text-muted">{by}</footer>
        </blockquote>
      </Reveal>
    </section>
  );
}
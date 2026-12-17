export default function Marquee({ items = [], tone = "light" }) {
  const row = [...items, ...items];
  const colors =
    tone === "dark" ? "bg-ink border-paper/10 text-paper/55" : "bg-paper border-ink/10 text-ink/45";

  return (
    <div aria-hidden="true" className={`overflow-hidden border-y py-6 lg:py-8 ${colors}`}>
      <div className="marquee flex w-max">
        {row.map((city, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap pe-10 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.75rem)] italic lg:gap-14 lg:pe-14"
          >
            {city}
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}
export default function Marquee({ items = [] }) {
    const row = [...items, ...items]; // two copies make a seamless loop
    return (
      <div aria-hidden="true" className="overflow-hidden border-y border-paper/10 bg-ink py-6 lg:py-8">
        <div className="marquee flex w-max">
          {row.map((city, i) => (
            <span
              key={i}
              className="flex items-center gap-10 whitespace-nowrap pe-10 font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.75rem)] italic text-paper/55 lg:gap-14 lg:pe-14"
            >
              {city}
              <span className="h-1.5 w-1.5 rounded-full bg-paper/35" />
            </span>
          ))}
        </div>
      </div>
    );
  }
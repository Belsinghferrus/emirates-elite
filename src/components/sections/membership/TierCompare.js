import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { CheckIcon, DashIcon } from "@/components/ui/Icons";

export default function TierCompare({ kicker, title, tiers, rows = [], labels }) {
  const keys = ["private", "corporate"];

  return (
    <section className="band bg-paper text-ink">
      <Reveal className="mb-[clamp(3rem,6vw,5rem)]">
        <p className="kicker mb-5 text-muted">{kicker}</p>
        <h2 className="text-display">{title}</h2>
      </Reveal>

      {/* Cards */}
      <Reveal stagger={0.12} className="grid gap-[var(--gap)] md:grid-cols-2">
        {keys.map((k) => (
          <div key={k} className="flex flex-col border border-line p-[clamp(1.75rem,3.5vw,3.5rem)]">
            <p className="kicker text-muted">{tiers[k].for}</p>
            <h3 className="mt-4 text-display">{tiers[k].title}</h3>
            <p className="mt-5 flex-1 text-muted">{tiers[k].text}</p>
            <Button href="#enquire" variant="outlineDark" className="mt-10 self-start">
              {labels.enquire}
            </Button>
          </div>
        ))}
      </Reveal>

      {/* Comparison */}
      <Reveal className="mt-[clamp(3rem,6vw,6rem)]">
        <table className="w-full border-collapse text-start">
          <caption className="sr-only">{labels.caption}</caption>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="py-4 pe-4 text-start font-normal text-muted">{labels.feature}</th>
              {keys.map((k) => (
                <th key={k} scope="col" className="w-24 py-4 text-center font-display text-title font-normal sm:w-40">
                  {tiers[k].title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line">
                <th scope="row" className="py-5 pe-4 text-start font-light">{r.label}</th>
                {keys.map((k) => (
                  <td key={k} className="py-5 text-center">
                    <span className="inline-grid place-items-center">
                      {r[k] ? <CheckIcon className="h-5 w-5" /> : <DashIcon className="h-5 w-5 text-ink/30" />}
                    </span>
                    <span className="sr-only">{r[k] ? labels.included : labels.notIncluded}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  );
}
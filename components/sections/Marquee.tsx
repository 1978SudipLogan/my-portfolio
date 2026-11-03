import { marqueeTech } from "@/data/skills";

/** Pure-CSS infinite marquee (server component, zero JS). */
export function Marquee() {
  const row = [...marqueeTech, ...marqueeTech];
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-line bg-ink-2/80 py-5" aria-label="Core technologies">
      <ul className="flex w-max animate-marquee items-center gap-12 pr-12 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= marqueeTech.length}
            className="flex items-center gap-12 whitespace-nowrap font-mono text-xl font-medium tracking-tight text-fg/60 transition-colors hover:text-accent md:text-2xl"
          >
            {t}
            <span aria-hidden="true" className="text-accent/70">{"//"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { marqueeTech } from "@/data/skills";

/** Pure-CSS infinite marquee (server component, zero JS). */
export function Marquee() {
  const row = [...marqueeTech, ...marqueeTech];
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-line bg-ink-2/60 py-6" aria-label="Core technologies">
      <ul className="flex w-max animate-marquee items-center gap-12 pr-12 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= marqueeTech.length}
            className="flex items-center gap-12 whitespace-nowrap font-display text-2xl font-medium tracking-tight text-fg/70 md:text-3xl"
          >
            {t}
            <span className="text-accent">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

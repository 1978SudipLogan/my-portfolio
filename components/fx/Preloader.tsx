import { personal } from "@/data/personal";

const lines = ["booting portfolio.sys", "loading modules: react, next, three", `welcome, visitor — ${personal.shortName.toLowerCase()} is online`];

/**
 * A short terminal "boot" overlay. Pure CSS: it plays for ~1.3s and fades out
 * on its own, so it never blocks the page even without JavaScript. Shown once
 * per session (an inline script in <head> marks repeat views), and skipped
 * instantly under reduced motion by the global animation override.
 */
export function Preloader() {
  return (
    <div aria-hidden="true" className="preloader pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-ink">
      <div className="w-[min(88vw,380px)] font-mono text-[13px]">
        {lines.map((l, i) => (
          <p key={l} className="preloader-line text-muted" style={{ animationDelay: `${i * 0.28}s` }}>
            <span className="text-accent">$</span> {l}
            {i === lines.length - 1 && <span className="ml-1 inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-accent" />}
          </p>
        ))}
        <div className="mt-5 h-px w-full overflow-hidden bg-line">
          <div className="preloader-bar h-full w-full origin-left bg-gradient-to-r from-accent via-accent-soft to-iris" />
        </div>
      </div>
    </div>
  );
}

/** Runs before paint: skip the boot overlay on repeat views within the same tab session. */
export const preloaderScript = `try{if(sessionStorage.getItem("booted"))document.documentElement.dataset.booted="1";else sessionStorage.setItem("booted","1")}catch(e){}`;

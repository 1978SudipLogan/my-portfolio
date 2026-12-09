import { storyCta, storyScenes } from "@/data/story";
import { Reveal } from "@/components/ui/Reveal";

/** Lightweight story for phones, reduced motion and no-WebGL: the same five beats as plain, readable sections. */
export function StoryFallback() {
  return (
    <div className="relative mx-auto max-w-3xl px-5 py-20 md:px-6">
      <ol className="space-y-14">
        {storyScenes.map((s, i) => (
          <Reveal as="li" key={s.id} y={18} className="relative border-l border-line pl-6">
            <span aria-hidden="true" className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent shadow-[0_0_12px_rgb(0_255_136/0.7)]" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent/80">{s.label}</p>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {s.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </p>
            {i === storyScenes.length - 1 && (
              <a
                href={storyCta.href}
                className="mt-6 inline-flex items-center rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink shadow-[0_0_24px_-8px_rgb(0_255_136/0.7)] transition-colors hover:bg-accent-soft"
              >
                {storyCta.label}
              </a>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

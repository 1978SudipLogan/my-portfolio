"use client";

/** Category pills. `value` null means "All". */
export function CategoryFilters({
  categories,
  value,
  onChange,
}: {
  categories: readonly string[];
  value: string | null;
  onChange: (next: string | null) => void;
}) {
  const options: (string | null)[] = [null, ...categories];
  return (
    <div role="group" aria-label="Filter technologies by category" className="flex flex-wrap justify-center gap-2">
      {options.map((c) => (
        <button
          key={c ?? "all"}
          type="button"
          onClick={() => onChange(c)}
          aria-pressed={value === c}
          className={`rounded-md border px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
            value === c ? "border-accent bg-accent text-ink" : "border-line text-muted hover:border-accent/50 hover:text-fg"
          }`}
        >
          {c ?? "All"}
        </button>
      ))}
    </div>
  );
}

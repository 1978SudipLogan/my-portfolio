/** Decorative terminal window title bar (traffic-light dots + optional path). */
export function TerminalBar({ path, className = "" }: { path?: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 border-b border-line bg-ink/70 px-4 py-2.5 font-mono text-[11px] text-dim ${className}`}
    >
      <span className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-accent/80" />
      </span>
      {path && <span className="truncate">{path}</span>}
    </div>
  );
}

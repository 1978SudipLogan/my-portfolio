import type { Metadata } from "next";
import { NotFoundTerminal } from "@/components/fx/NotFoundTerminal";

export const metadata: Metadata = { title: "404 — Page not found" };

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5 py-16">
      <div className="hairline-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[520px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[140px]" />
      <NotFoundTerminal />
    </main>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";
import { MatrixRain } from "@/components/ui/MatrixRain";

/** 404: glitching code above a fully interactive local terminal; `matrix` toggles a background glyph rain. */
export function NotFoundTerminal() {
  const path = usePathname().slice(0, 80);
  const [matrix, setMatrix] = useState(false);
  const matrixRef = useRef(false);

  return (
    <>
      {matrix && <MatrixRain force className="pointer-events-none fixed inset-0 -z-10 size-full opacity-40" />}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex h-dvh w-full max-w-5xl flex-col gap-3 px-3 py-3 md:gap-4 md:px-6 md:py-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h1 data-text="404" className="glitch font-display text-5xl font-bold leading-none tracking-[-0.06em] text-gradient md:text-7xl">
            404
          </h1>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-ink shadow-[0_0_28px_-8px_rgb(0_255_136/0.6)] transition-colors hover:bg-accent-soft"
          >
            <ArrowLeft className="size-4" /> Take me home
          </Link>
        </div>
        <div className="min-h-0 flex-1">
          <InteractiveTerminal
            path={path}
            onMatrix={() => {
              const next = !matrixRef.current;
              matrixRef.current = next;
              setMatrix(next);
              return next;
            }}
          />
        </div>
      </motion.div>
    </>
  );
}

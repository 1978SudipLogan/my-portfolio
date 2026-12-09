"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { techCategories, techNodes } from "@/data/techDetails";
import { TechVisual } from "@/components/three/Scenes";
import { useWebGLSupport } from "@/components/three/useWebGL";
import { useMediaQuery } from "@/lib/hooks";
import { CategoryFilters } from "./CategoryFilters";
import { TechGrid } from "./TechGrid";
import { TechPanel } from "./TechPanel";

/**
 * Interactive technology universe. 3D (lazy, WebGL-gated) on desktop; 2D grid / scroll strip on phones
 * or when WebGL is unavailable. Selection and filter state live here and drive both views.
 */
export function SkillsUniverse() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const webgl = useWebGLSupport();
  const wide = useMediaQuery("(min-width: 768px)");
  const use3d = wide && webgl === true;
  const selected = techNodes.find((n) => n.id === selectedId) ?? null;

  if (techNodes.length === 0) return null;

  return (
    <div className="mb-16 md:mb-20">
      {techCategories.length > 1 && <CategoryFilters categories={techCategories} value={category} onChange={setCategory} />}

      {use3d ? (
        <div className="relative mt-6 h-[560px] overflow-hidden rounded-2xl border border-line bg-ink/60 lg:h-[640px]">
          <TechVisual nodes={techNodes} selectedId={selectedId} category={category} onSelect={setSelectedId} />
          <p className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">
            {"// hover to inspect · click a node"}
          </p>
          <AnimatePresence>
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
                className="absolute right-5 top-5 w-[min(320px,calc(100%-2.5rem))]"
              >
                <TechPanel node={selected} onClose={() => setSelectedId(null)} />
              </motion.div>
            )}
          </AnimatePresence>
          {/* The canvas is aria-hidden; keyboard and screen-reader users get the same nodes as real buttons. */}
          <div className="sr-only">
            <TechGrid nodes={techNodes} selectedId={selectedId} category={category} onSelect={setSelectedId} />
          </div>
        </div>
      ) : (
        <div className={`mt-6 min-h-[200px] ${webgl === false ? "" : "md:min-h-[560px] lg:min-h-[640px]"}`}>
          <TechGrid nodes={techNodes} selectedId={selectedId} category={category} onSelect={setSelectedId} />
          <AnimatePresence>
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-4"
              >
                <TechPanel node={selected} onClose={() => setSelectedId(null)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

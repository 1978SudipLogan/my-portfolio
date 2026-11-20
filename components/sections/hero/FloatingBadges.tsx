"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect } from "react";
import { personal } from "@/data/personal";
import { useFinePointer, useMediaQuery } from "@/lib/hooks";

/** Resting spots in a loose column on the hero's right edge (clear of the headline) and a parallax depth for each. */
const SPOTS = [
  { left: "6%", top: "0%", depth: 26, dur: 11 },
  { left: "54%", top: "16%", depth: 40, dur: 13 },
  { left: "60%", top: "40%", depth: 18, dur: 10 },
  { left: "56%", top: "62%", depth: 34, dur: 14 },
  { left: "8%", top: "84%", depth: 22, dur: 12 },
  { left: "48%", top: "100%", depth: 30, dur: 15 },
];

function Badge({
  label,
  spot,
  index,
  mx,
  my,
  interactive,
}: {
  label: string;
  spot: (typeof SPOTS)[number];
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  interactive: boolean;
}) {
  const x = useTransform(mx, (v) => v * spot.depth);
  const y = useTransform(my, (v) => v * spot.depth);
  return (
    <motion.div
      className="absolute"
      style={{ left: spot.left, top: spot.top, x, y }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.3 + index * 0.1 }}
    >
      <div className="animate-drift" style={{ ["--drift-duration" as string]: `${spot.dur}s`, ["--drift-delay" as string]: `${-index * 1.7}s` }}>
        <motion.span
          drag={interactive}
          dragSnapToOrigin
          dragElastic={0.6}
          whileHover={interactive ? { scale: 1.12 } : undefined}
          whileDrag={{ scale: 1.18, rotate: -4 }}
          data-cursor
          title={interactive ? "Drag me" : undefined}
          className={`inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-md border border-accent/25 bg-ink/70 px-3 py-1.5 font-mono text-xs text-fg/85 shadow-[0_0_24px_-10px_rgb(0_255_136/0.7)] backdrop-blur-md transition-[border-color,color,box-shadow] duration-300 hover:border-accent/70 hover:text-accent hover:shadow-[0_0_28px_-6px_rgb(0_255_136/0.7)] ${
            interactive ? "pointer-events-auto cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          <span className="size-1.5 rounded-full bg-accent/80" />
          {label}
        </motion.span>
      </div>
    </motion.div>
  );
}

/**
 * Technology badges orbiting the hero's 3D core. They drift slowly, shift with
 * mouse parallax at different depths, and can be flung around (they spring
 * back). Wide desktop only (≥1280px); static drift without a fine pointer.
 */
export function FloatingBadges() {
  const wide = useMediaQuery("(min-width: 1280px)");
  const fine = useFinePointer();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * -1);
      rawY.set((e.clientY / window.innerHeight - 0.5) * -1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, rawX, rawY]);

  if (!wide) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute bottom-[18%] right-[2%] top-[16%] z-10 hidden w-[17%] xl:block">
      {personal.heroStack.slice(0, SPOTS.length).map((t, i) => (
        <Badge key={t} label={t} spot={SPOTS[i]} index={i} mx={mx} my={my} interactive={fine} />
      ))}
    </div>
  );
}

"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from "framer-motion";
import type { PointerEvent } from "react";
import { useFinePointer } from "@/lib/hooks";

type TiltProps = HTMLMotionProps<"div"> & {
  /** Max rotation in degrees. */
  max?: number;
  /** Draw a soft light that follows the pointer. */
  glare?: boolean;
};

/**
 * Subtle 3D tilt toward a fine pointer, driven by motion values (no re-renders).
 * Inert on touch devices and with reduced motion.
 */
export function Tilt({ max = 6, glare = true, className = "", style, children, ...rest }: TiltProps) {
  const fine = useFinePointer();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 170, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgb(0 255 136 / 0.12), transparent 55%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={fine ? { rotateX, rotateY, transformPerspective: 1100, ...style } : style}
      className={`group/tilt relative ${className}`}
      {...rest}
    >
      {children as React.ReactNode}
      {glare && fine && (
        <motion.span
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        />
      )}
    </motion.div>
  );
}

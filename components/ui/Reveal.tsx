"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  /** Render as a list item (inside <ul>/<ol>) instead of a div. */
  as?: "div" | "li";
};

/** Fades and lifts content into view once. Reduced motion → opacity only. */
export function Reveal({ delay = 0, y = 28, as = "div", children, ...rest }: RevealProps) {
  const anim = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  };
  if (as === "li") {
    return (
      <motion.li {...anim} {...(rest as HTMLMotionProps<"li">)}>
        {children}
      </motion.li>
    );
  }
  return (
    <motion.div {...anim} {...rest}>
      {children}
    </motion.div>
  );
}

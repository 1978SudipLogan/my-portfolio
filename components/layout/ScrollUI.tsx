"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** Thin reading-progress bar at the top of the page plus a floating back-to-top button. */
export function ScrollUI() {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [footerTopVisible, setFooterTopVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 900));

  // The footer has its own back-to-top button; hide the floating one while it's on screen.
  useEffect(() => {
    const el = document.getElementById("footer-top");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setFooterTopVisible(e.isIntersecting), { rootMargin: "0px 0px 120px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showTop = scrolled && !footerTopVisible;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent-soft to-iris"
      />
      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-40 grid place-items-center rounded-md border border-line-strong bg-ink-2/90 text-fg shadow-[0_10px_30px_-10px_rgb(0_0_0/0.7)] backdrop-blur-xl transition-colors hover:border-accent/60 hover:text-accent hover:shadow-[0_0_20px_-6px_rgb(0_255_136/0.6)] md:bottom-8 md:right-8 size-11 md:size-12"
          >
            <ArrowUp className="size-5" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}

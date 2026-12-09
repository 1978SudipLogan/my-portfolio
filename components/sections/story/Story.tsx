"use client";

import { useReducedMotion } from "framer-motion";
import { useWebGLSupport } from "@/components/three/useWebGL";
import { useMediaQuery } from "@/lib/hooks";
import { PinnedStory } from "./PinnedStory";
import { StoryFallback } from "./StoryFallback";

/**
 * Scroll-controlled 3D story. Pinned 3D on desktop with WebGL; a light stacked version for phones,
 * reduced motion and no-WebGL. The first render (SSR and hydration) is always the stacked version, so there is no mismatch.
 */
export function Story() {
  const wide = useMediaQuery("(min-width: 768px)");
  const reduced = useReducedMotion();
  const webgl = useWebGLSupport();
  const pinned = wide && !reduced && webgl === true;

  return <div id="story">{pinned ? <PinnedStory /> : <StoryFallback />}</div>;
}

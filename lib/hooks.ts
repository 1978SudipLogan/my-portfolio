"use client";

import { useSyncExternalStore } from "react";

function subscribeTo(query: string) {
  return (cb: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", cb);
    return () => mql.removeEventListener("change", cb);
  };
}

/** Live `matchMedia` result. Returns `false` during SSR and before hydration. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    subscribeTo(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Mouse/trackpad with hover, no reduced-motion preference: pointer-driven effects are allowed. */
export const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function useFinePointer(): boolean {
  return useMediaQuery(FINE_POINTER);
}

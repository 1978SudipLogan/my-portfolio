"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detect(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cached = !!gl;
    // Release the probe context immediately.
    (gl as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

const subscribe = () => () => {};

/**
 * Returns `null` during SSR / before hydration, then `true` or `false`
 * depending on whether the browser can create a WebGL context.
 */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore<boolean | null>(subscribe, detect, () => null);
}

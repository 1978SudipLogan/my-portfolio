"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Component, useRef, type ComponentType, type ReactNode } from "react";
import { useWebGLSupport } from "./useWebGL";

export type SceneProps = {
  /** False when the canvas is scrolled out of view — the render loop pauses. */
  active: boolean;
  /** True when the visitor prefers reduced motion — render a still frame. */
  reducedMotion: boolean;
};

type GateProps<P> = {
  Scene: ComponentType<SceneProps & P>;
  sceneProps?: P;
  fallback: ReactNode;
  className?: string;
};

/** Catches WebGL context/shader failures and shows the static fallback. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Mounts a (dynamically imported) 3D scene only when WebGL is available,
 * pauses it when off-screen, and passes reduced-motion through. Anything
 * else — SSR, no WebGL, a crash — renders the lightweight CSS fallback.
 */
export function SceneGate<P extends object = object>({ Scene, sceneProps, fallback, className }: GateProps<P>) {
  const ref = useRef<HTMLDivElement>(null);
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion() ?? false;
  const near = useInView(ref, { margin: "200px 0px", once: true });
  const visible = useInView(ref, { margin: "100px 0px" });

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {webgl && near ? (
        <SceneBoundary fallback={fallback}>
          <Scene active={visible} reducedMotion={reduced} {...(sceneProps as P)} />
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

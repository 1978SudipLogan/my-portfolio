"use client";

import dynamic from "next/dynamic";
import { SceneGate } from "./SceneGate";
import type { CoreSceneProps } from "./CoreScene";
import type { StorySceneProps } from "./StoryScene";
import type { TechSceneProps } from "./TechScene";

/* Heavy three.js bundles are split out and only fetched on the client. */
const HeroSceneLazy = dynamic(() => import("./HeroScene"), { ssr: false });
const CoreSceneLazy = dynamic(() => import("./CoreScene"), { ssr: false });
const StorySceneLazy = dynamic(() => import("./StoryScene"), { ssr: false });
const TechSceneLazy = dynamic(() => import("./TechScene"), { ssr: false });

/** Static fallback used before load, without WebGL, or if the scene fails. */
function OrbFallback({ size = "lg" }: { size?: "lg" | "md" }) {
  const dim = size === "lg" ? "w-[min(78vw,460px)]" : "w-[min(60vw,280px)]";
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className={`relative aspect-square ${dim} animate-float`}>
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_28%,#5effb0_0%,#00ff88_28%,#063d27_58%,#07120e_78%)] opacity-90 blur-[2px]" />
        <div className="absolute inset-[-14%] rounded-full border border-accent/30 [transform:rotateX(70deg)]" />
        <div className="absolute inset-[-26%] rounded-full border border-iris/20 [transform:rotateX(70deg)_rotateY(20deg)]" />
        <div className="absolute inset-0 rounded-full shadow-[0_0_120px_30px_rgb(0_255_136/0.22)]" />
      </div>
    </div>
  );
}

export function HeroVisual() {
  return <SceneGate Scene={HeroSceneLazy} fallback={<OrbFallback />} className="absolute inset-0" />;
}

export function ContactVisual({ energy }: CoreSceneProps) {
  return (
    <SceneGate
      Scene={CoreSceneLazy}
      sceneProps={{ energy }}
      fallback={<OrbFallback size="md" />}
      className="absolute inset-0"
    />
  );
}

export function TechVisual(props: TechSceneProps) {
  return (
    <SceneGate
      Scene={TechSceneLazy}
      sceneProps={props}
      fallback={<OrbFallback size="md" />}
      className="absolute inset-0"
    />
  );
}

/** Scroll-story canvas. No fallback art: the DOM text layer carries the story. */
export function StoryVisual(props: StorySceneProps) {
  return <SceneGate Scene={StorySceneLazy} sceneProps={props} fallback={null} className="absolute inset-0" />;
}

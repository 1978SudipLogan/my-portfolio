"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { SceneProps } from "./SceneGate";

const accent = new THREE.Color("#00ff88");
const mint = new THREE.Color("#34d399");

export type CoreSceneProps = {
  /** 0 = idle, 1 = typing / focused, 2 = submitted. Raises the scene's energy. */
  energy: number;
};

function Reactor({ energy, reducedMotion }: CoreSceneProps & { reducedMotion: boolean }) {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const innerMat = useRef<THREE.MeshBasicMaterial>(null);
  const current = useRef(0);

  useFrame((state, delta) => {
    current.current = THREE.MathUtils.lerp(current.current, energy, 0.05);
    const e = current.current;
    const t = state.clock.elapsedTime;
    const speed = reducedMotion ? 0 : 0.25 + e * 0.35;
    if (outer.current) {
      outer.current.rotation.y += delta * speed;
      outer.current.rotation.x += delta * speed * 0.4;
    }
    if (inner.current) {
      const pulse = reducedMotion ? 1 : 1 + Math.sin(t * (2 + e * 2)) * 0.04 * (1 + e);
      inner.current.scale.setScalar(0.62 * pulse);
      inner.current.rotation.y -= delta * speed * 1.5;
    }
    if (innerMat.current) {
      innerMat.current.color.copy(accent).lerp(mint, Math.max(0, e - 1));
    }
    if (halo.current) {
      halo.current.rotation.z += delta * speed * 0.6;
    }
  });

  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#f1f5f9" wireframe transparent opacity={0.18} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial ref={innerMat} color="#00ff88" wireframe toneMapped={false} />
      </mesh>
      <mesh ref={halo} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.05, 0.005, 6, 180]} />
        <meshBasicMaterial color="#00e5ff" transparent opacity={0.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function CoreScene({ active, reducedMotion, energy }: SceneProps & CoreSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={!active ? "never" : reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="!touch-auto"
    >
      <Reactor energy={energy} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

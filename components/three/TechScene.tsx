"use client";

import { Html, PerformanceMonitor, Stars, useCursor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { TechNode } from "@/data/types";
import type { SceneProps } from "./SceneGate";

export type TechSceneProps = {
  nodes: TechNode[];
  selectedId: string | null;
  /** Active category filter; nodes outside it are dimmed. null = all. */
  category: string | null;
  onSelect: (id: string | null) => void;
};

const RINGS = [
  { radius: 2.5, tilt: 0.35, speed: 0.1 },
  { radius: 3.5, tilt: -0.5, speed: -0.07 },
  { radius: 4.5, tilt: 0.75, speed: 0.045 },
];

type Shared = {
  nodeGeo: THREE.IcosahedronGeometry;
  ringGeos: THREE.TorusGeometry[];
  idle: THREE.MeshStandardMaterial;
  active: THREE.MeshStandardMaterial;
  dim: THREE.MeshStandardMaterial;
  ring: THREE.MeshBasicMaterial;
};

/** Geometries and materials are created once and shared by every node, then disposed on unmount. */
function useShared(): Shared {
  const shared = useMemo<Shared>(
    () => ({
      nodeGeo: new THREE.IcosahedronGeometry(0.2, 1),
      ringGeos: RINGS.map((r) => new THREE.TorusGeometry(r.radius, 0.006, 6, 160)),
      idle: new THREE.MeshStandardMaterial({ color: "#0b2a20", emissive: "#00e5ff", emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.4 }),
      active: new THREE.MeshStandardMaterial({ color: "#062b1b", emissive: "#00ff88", emissiveIntensity: 1.6, roughness: 0.25, metalness: 0.3 }),
      dim: new THREE.MeshStandardMaterial({ color: "#0a1712", emissive: "#1d5c41", emissiveIntensity: 0.25, roughness: 0.6, transparent: true, opacity: 0.45 }),
      ring: new THREE.MeshBasicMaterial({ color: "#00e5ff", transparent: true, opacity: 0.22, toneMapped: false }),
    }),
    [],
  );
  useEffect(
    () => () => {
      shared.nodeGeo.dispose();
      shared.ringGeos.forEach((g) => g.dispose());
      shared.idle.dispose();
      shared.active.dispose();
      shared.dim.dispose();
      shared.ring.dispose();
    },
    [shared],
  );
  return shared;
}

type Placed = { node: TechNode; ring: number; angle: number; phase: number };

function Node({
  placed,
  shared,
  state,
  reduced,
  register,
  onHover,
  onSelect,
}: {
  placed: Placed;
  shared: Shared;
  state: "idle" | "hover" | "selected" | "dim";
  reduced: boolean;
  register: (id: string, o: THREE.Object3D | null) => void;
  onHover: (id: string | null) => void;
  onSelect: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const { radius } = RINGS[placed.ring];
  const target = state === "selected" ? 1.7 : state === "hover" ? 1.4 : 1;
  const material = state === "idle" ? shared.idle : state === "dim" ? shared.dim : shared.active;

  // Scale / spin / float run in the frame loop on refs: no React state per frame.
  useFrame((s, delta) => {
    if (!group.current || !mesh.current) return;
    const k = 1 - Math.exp(-delta * 8);
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, target, k));
    if (!reduced) {
      mesh.current.rotation.y += delta * (state === "selected" ? 1.4 : 0.5);
      mesh.current.position.y = Math.sin(s.clock.elapsedTime * 0.9 + placed.phase) * 0.08;
    }
  });
  // Reduced motion renders on demand, so set the scale straight away.
  useEffect(() => {
    if (reduced) group.current?.scale.setScalar(target);
  }, [reduced, target]);

  return (
    <group ref={(o) => { group.current = o; register(placed.node.id, o); }} position={[Math.cos(placed.angle) * radius, 0, Math.sin(placed.angle) * radius]}>
      <mesh
        ref={mesh}
        geometry={shared.nodeGeo}
        material={material}
        onPointerOver={(e) => { e.stopPropagation(); onHover(placed.node.id); }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => { e.stopPropagation(); onSelect(); }}
      />
      {(state === "hover" || state === "selected") && (
        <Html center position={[0, 0.48, 0]} style={{ pointerEvents: "none" }} zIndexRange={[20, 0]}>
          <span className="whitespace-nowrap rounded-md border border-accent/40 bg-ink/85 px-2.5 py-1 font-mono text-xs text-accent backdrop-blur">
            {placed.node.label}
          </span>
        </Html>
      )}
    </group>
  );
}

function Core({ reduced }: { reduced: boolean }) {
  const shell = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (shell.current && !reduced) {
      shell.current.rotation.y += delta * 0.18;
      shell.current.rotation.x += delta * 0.07;
    }
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshBasicMaterial color="#00ff88" toneMapped={false} />
      </mesh>
      <mesh scale={1.55}>
        <sphereGeometry args={[0.85, 24, 24]} />
        <meshBasicMaterial color="#00ff88" transparent opacity={0.09} side={THREE.BackSide} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.25, 1]} />
        <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.28} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const b = Math.sin(i * 78.233) * 12345.6789;
      const c = Math.sin(i * 39.425) * 24634.6345;
      const theta = (a - Math.floor(a)) * Math.PI * 2;
      const phi = Math.acos(2 * (b - Math.floor(b)) - 1);
      const r = 3 + (c - Math.floor(c)) * 5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);
  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.02;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00ff88" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Pointer parallax plus an ease toward the selected node. Camera values are lerped, never set via state. */
function CameraRig({ selectedId, objects }: { selectedId: string | null; objects: React.RefObject<Map<string, THREE.Object3D>> }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const world = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, delta) => {
    target.set(state.pointer.x * 1.1, 1.6 + state.pointer.y * 0.7, 8.6);
    look.set(0, 0, 0);
    const o = selectedId ? objects.current.get(selectedId) : undefined;
    if (o) {
      o.getWorldPosition(world);
      target.addScaledVector(world, 0.22);
      look.addScaledVector(world, 0.12);
    }
    const k = 1 - Math.exp(-delta * 2.5);
    camera.position.lerp(target, k);
    camera.lookAt(look);
  });
  return null;
}

function Universe({ nodes, selectedId, category, onSelect, reducedMotion }: TechSceneProps & { reducedMotion: boolean }) {
  const shared = useShared();
  const [hover, setHover] = useState<string | null>(null);
  useCursor(hover !== null);
  const objects = useRef(new Map<string, THREE.Object3D>());
  const rings = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];

  const placed = useMemo<Placed[]>(() => {
    const perRing = RINGS.map(() => [] as TechNode[]);
    nodes.forEach((n, i) => perRing[i % RINGS.length].push(n));
    return perRing.flatMap((list, ring) =>
      list.map((node, i) => ({ node, ring, angle: (i / list.length) * Math.PI * 2 + ring, phase: ring * 1.7 + i })),
    );
  }, [nodes]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    rings.forEach((r, i) => {
      if (r.current) r.current.rotation.y += delta * RINGS[i].speed;
    });
  });

  const register = (id: string, o: THREE.Object3D | null) => {
    if (o) objects.current.set(id, o);
    else objects.current.delete(id);
  };

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 0, 0]} intensity={40} color="#00ff88" distance={14} />
      <pointLight position={[-5, 4, 4]} intensity={30} color="#00e5ff" />
      <Stars radius={30} depth={30} count={reducedMotion ? 600 : 1200} factor={2.5} saturation={0} fade speed={reducedMotion ? 0 : 0.4} />
      <Dust count={300} />
      <Core reduced={reducedMotion} />
      {RINGS.map((r, i) => (
        <group key={r.radius} ref={rings[i]} rotation={[r.tilt, 0, 0]}>
          <mesh geometry={shared.ringGeos[i]} material={shared.ring} rotation={[Math.PI / 2, 0, 0]} />
          {placed
            .filter((p) => p.ring === i)
            .map((p) => {
              const dimmed = category !== null && p.node.category !== category && p.node.id !== selectedId;
              const state = p.node.id === selectedId ? "selected" : hover === p.node.id ? "hover" : dimmed ? "dim" : "idle";
              return (
                <Node
                  key={p.node.id}
                  placed={p}
                  shared={shared}
                  state={state}
                  reduced={reducedMotion}
                  register={register}
                  onHover={setHover}
                  onSelect={() => onSelect(p.node.id === selectedId ? null : p.node.id)}
                />
              );
            })}
        </group>
      ))}
      {!reducedMotion && <CameraRig selectedId={selectedId} objects={objects} />}
    </>
  );
}

export default function TechScene({ active, reducedMotion, ...props }: SceneProps & TechSceneProps) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={!active ? "never" : reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 1.6, 8.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!touch-auto"
      onPointerMissed={() => props.onSelect(null)}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <Universe {...props} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

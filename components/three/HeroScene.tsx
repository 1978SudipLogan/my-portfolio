"use client";

import { Environment, Float, Lightformer, MeshDistortMaterial, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState, type ComponentRef } from "react";
import * as THREE from "three";
import type { SceneProps } from "./SceneGate";

const ACCENT = new THREE.Color("#00ff88");
const IRIS = new THREE.Color("#00e5ff");

/** Iridescent, slowly-breathing core. */
function Core({ reducedMotion }: { reducedMotion: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.y += delta * 0.12;
    mesh.current.rotation.x = Math.sin(t * 0.25) * 0.15;
    if (material.current) {
      // Distortion rises slightly as the pointer moves away from centre.
      const p = state.pointer.length();
      material.current.distort = THREE.MathUtils.lerp(material.current.distort, 0.32 + p * 0.18, 0.04);
    }
  });

  return (
    <mesh ref={mesh} scale={1.35}>
      <icosahedronGeometry args={[1, 48]} />
      <MeshDistortMaterial
        ref={material}
        color="#0b2a1e"
        roughness={0.2}
        metalness={0.7}
        clearcoat={1}
        clearcoatRoughness={0.15}
        iridescence={1}
        iridescenceIOR={1.6}
        iridescenceThicknessRange={[120, 680]}
        distort={0.35}
        speed={reducedMotion ? 0 : 1.6}
      />
    </mesh>
  );
}

/** Thin orbital rings, tilted on different axes. */
function Rings() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      child.rotation.z += delta * (0.08 + i * 0.05) * (i % 2 ? -1 : 1);
    });
  });
  const rings = [
    { r: 2.15, tilt: [1.2, 0.2, 0], color: ACCENT, opacity: 0.75 },
    { r: 2.55, tilt: [1.45, -0.5, 0.3], color: IRIS, opacity: 0.45 },
    { r: 3.0, tilt: [1.05, 0.6, -0.2], color: ACCENT, opacity: 0.22 },
  ] as const;
  return (
    <group ref={group}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={ring.tilt as unknown as THREE.Euler}>
          <torusGeometry args={[ring.r, 0.006, 8, 220]} />
          <meshBasicMaterial color={ring.color} transparent opacity={ring.opacity} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Small satellites that orbit on Float. */
function Satellites() {
  const items = [
    { pos: [2.4, 1.1, -0.4], s: 0.14, geo: "oct", color: "#00ff88" },
    { pos: [2.6, -1.9, 0.3], s: 0.11, geo: "box", color: "#00e5ff" },
    { pos: [-1.7, 1.6, -0.8], s: 0.08, geo: "ico", color: "#5effb0" },
    { pos: [1.6, -1.7, 0.6], s: 0.1, geo: "ico", color: "#f1f5f9" },
  ] as const;
  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={1.4 + i * 0.3} rotationIntensity={2} floatIntensity={1.4}>
          <mesh position={it.pos as unknown as THREE.Vector3} scale={it.s}>
            {it.geo === "oct" && <octahedronGeometry args={[1, 0]} />}
            {it.geo === "box" && <boxGeometry args={[1.2, 1.2, 1.2]} />}
            {it.geo === "ico" && <icosahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial color={it.color} roughness={0.3} metalness={0.6} flatShading />
          </mesh>
        </Float>
      ))}
    </>
  );
}

/** A soft field of drifting points. */
function Dust({ count = 700 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spherical shell distribution.
      const a = Math.sin(i * 12.9898) * 43758.5453;
      const b = Math.sin(i * 78.233) * 12345.6789;
      const c = Math.sin(i * 39.425) * 24634.6345;
      const u = a - Math.floor(a);
      const v = b - Math.floor(b);
      const w = c - Math.floor(c);
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 3.4 + w * 4.5;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi) - 2;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#f1f5f9" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Eases the camera toward the pointer for a subtle parallax. */
function CameraRig() {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((state) => {
    target.set(state.pointer.x * 0.6, state.pointer.y * 0.4, camera.position.z);
    camera.position.lerp(target, 0.035);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene({ active, reducedMotion }: SceneProps) {
  const [dpr, setDpr] = useState(1.5);
  const isSmall = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={!active ? "never" : reducedMotion ? "demand" : "always"}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!touch-auto"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#e3fff0" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#00e5ff" />
      <pointLight position={[3, -3, -2]} intensity={25} color="#00ff88" />

      <group position={[isSmall ? 0.6 : 0.2, isSmall ? 0.35 : 0, 0]} scale={isSmall ? 0.62 : 1}>
        <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.4} floatIntensity={0.8}>
          <Core reducedMotion={reducedMotion} />
        </Float>
        <Rings />
        <Satellites />
      </group>
      <Dust count={isSmall ? 350 : 700} />
      {!reducedMotion && <CameraRig />}

      {/* Local light-former environment: no HDR files fetched from the network. */}
      <Environment resolution={128}>
        <Lightformer form="ring" intensity={4} color="#00ff88" position={[3, 2, 4]} scale={3} />
        <Lightformer form="rect" intensity={3} color="#00e5ff" position={[-4, 1, 2]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 5, -3]} scale={[6, 1, 1]} />
      </Environment>
    </Canvas>
  );
}

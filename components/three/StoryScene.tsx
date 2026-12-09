"use client";

import { Html, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFinePointer } from "@/lib/hooks";
import type { SceneProps } from "./SceneGate";

/** Scroll progress 0..1, written by the GSAP master timeline and read here every frame (no React state). */
export type StoryState = { t: number };

export type StorySceneProps = {
  state: { current: StoryState } | StoryState;
  /** Technology names shown around the sphere (scene 2-3). */
  techLabels: string[];
  /** Project names for the structures (scene 4). */
  projectTitles: string[];
};

const sm = (x: number) => x * x * (3 - 2 * x);
type Keys = [number, number][];

/** Smoothstep-interpolated keyframes over scroll progress. Pure function of t, so scrubbing is perfectly reversible. */
function curve(t: number, keys: Keys): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      return v0 + (v1 - v0) * sm((t - t0) / (t1 - t0));
    }
  }
  return keys[keys.length - 1][1];
}

const K = {
  dustOpacity: [[0, 0], [0.08, 0.55], [0.8, 0.55], [1, 0.25]] as Keys,
  dustScale: [[0, 1], [0.4, 1], [0.6, 1.3], [0.8, 1.1], [1, 0.15]] as Keys,
  netOpacity: [[0.36, 0], [0.5, 1], [0.8, 0.9], [0.95, 0]] as Keys,
  netScale: [[0, 1], [0.4, 1], [0.6, 1.25], [0.8, 1.1], [1, 0.12]] as Keys,
  objOpacity: [[0, 0], [0.1, 0.9], [0.18, 0.9], [0.3, 0]] as Keys,
  objScale: [[0, 0.15], [0.12, 1], [0.3, 0.5]] as Keys,
  core: [[0, 0], [0.14, 0], [0.3, 0.8], [0.4, 0.8], [0.6, 1.4], [0.72, 1.0], [0.82, 0.8], [1, 1.15]] as Keys,
  halo: [[0, 0], [0.3, 0.08], [0.8, 0.1], [1, 0.28]] as Keys,
  ring: [[0, 0], [0.15, 0], [0.3, 1], [0.6, 1.25], [0.75, 1], [0.82, 1], [0.95, 0.15], [1, 0.12]] as Keys,
  ringOpacity: [[0.15, 0], [0.3, 0.5], [0.8, 0.4], [0.95, 0]] as Keys,
  tech: [[0.2, 0], [0.3, 1], [0.4, 1], [0.5, 0]] as Keys,
  structure: [[0.54, 0], [0.66, 1], [0.8, 1], [0.94, 0]] as Keys,
  project: [[0.6, 0], [0.7, 1], [0.8, 1], [0.88, 0]] as Keys,
  camZ: [[0, 9], [0.2, 8], [0.4, 7.2], [0.6, 9.5], [0.8, 8.2], [1, 6.5]] as Keys,
  camY: [[0, 0.4], [0.3, 1.2], [0.6, 1.8], [0.8, 0.6], [1, 0]] as Keys,
};

const RINGS = [
  { radius: 2.2, tilt: 0.4, speed: 0.12 },
  { radius: 3.0, tilt: -0.55, speed: -0.09 },
  { radius: 3.8, tilt: 0.8, speed: 0.06 },
];
const BASES: [number, number, number][] = [
  [-2.7, 0.5, 0],
  [2.7, -0.3, 0],
];

const rnd = (i: number, k: number) => {
  const a = Math.sin(i * k) * 43758.5453;
  return a - Math.floor(a);
};

/** Static pseudo-random points on a spherical shell (deterministic: no hydration or re-render surprises). */
function shell(count: number, r0: number, r1: number, flatten = 1): Float32Array {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = rnd(i, 12.9898) * Math.PI * 2;
    const phi = Math.acos(2 * rnd(i, 78.233) - 1);
    const r = r0 + rnd(i, 39.425) * (r1 - r0);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * flatten;
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

/** Connect each network node to up to three near neighbours. */
function links(nodes: Float32Array, maxDist: number): Float32Array {
  const n = nodes.length / 3;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    let made = 0;
    for (let j = i + 1; j < n && made < 3; j++) {
      const dx = nodes[i * 3] - nodes[j * 3];
      const dy = nodes[i * 3 + 1] - nodes[j * 3 + 1];
      const dz = nodes[i * 3 + 2] - nodes[j * 3 + 2];
      if (dx * dx + dy * dy + dz * dz < maxDist * maxDist) {
        out.push(nodes[i * 3], nodes[i * 3 + 1], nodes[i * 3 + 2], nodes[j * 3], nodes[j * 3 + 1], nodes[j * 3 + 2]);
        made++;
      }
    }
  }
  return new Float32Array(out);
}

const labelClass =
  "whitespace-nowrap rounded-md border border-accent/40 bg-ink/80 px-2.5 py-1 font-mono text-xs text-accent opacity-0 backdrop-blur will-change-[opacity]";

function World({ state, techLabels, projectTitles }: StorySceneProps) {
  const fine = useFinePointer();
  const { camera } = useThree();
  const read = () => ("current" in state ? state.current : state);

  const dust = useMemo(() => shell(500, 3, 9, 0.7), []);
  const net = useMemo(() => shell(90, 2.4, 4.4, 0.8), []);
  const lines = useMemo(() => links(net, 1.9), [net]);
  const structures = projectTitles.slice(0, 2);

  const dustGroup = useRef<THREE.Group>(null);
  const dustMat = useRef<THREE.PointsMaterial>(null);
  const netGroup = useRef<THREE.Group>(null);
  const netPointsMat = useRef<THREE.PointsMaterial>(null);
  const netLinesMat = useRef<THREE.LineBasicMaterial>(null);
  const obj = useRef<THREE.Mesh>(null);
  const objMat = useRef<THREE.MeshBasicMaterial>(null);
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const haloMat = useRef<THREE.MeshBasicMaterial>(null);
  const ringGroups = useRef<(THREE.Group | null)[]>([]);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const structGroups = useRef<(THREE.Group | null)[]>([]);
  const techEls = useRef<(HTMLDivElement | null)[]>([]);
  const projEls = useRef<(HTMLDivElement | null)[]>([]);
  const look = useMemo(() => new THREE.Vector3(), []);
  const goal = useMemo(() => new THREE.Vector3(), []);

  // Tech labels spread over the three rings.
  const techPlacement = useMemo(
    () =>
      techLabels.slice(0, 8).map((label, i) => {
        const ring = i % RINGS.length;
        const idx = Math.floor(i / RINGS.length);
        return { label, ring, angle: idx * 2.1 + ring * 0.9 };
      }),
    [techLabels],
  );

  // Shared rings material/geometry are declared in JSX, which R3F disposes on unmount.
  useEffect(() => () => void (techEls.current = []), []);

  useFrame((s, delta) => {
    const t = read().t;
    const time = s.clock.elapsedTime;

    // Particles
    if (dustMat.current) dustMat.current.opacity = curve(t, K.dustOpacity);
    dustGroup.current?.scale.setScalar(curve(t, K.dustScale));
    if (dustGroup.current) dustGroup.current.rotation.y += delta * 0.02;

    // Network
    const no = curve(t, K.netOpacity);
    if (netGroup.current) {
      netGroup.current.visible = no > 0.01;
      netGroup.current.scale.setScalar(curve(t, K.netScale));
      netGroup.current.rotation.y = time * 0.03 + t * 1.2;
    }
    if (netPointsMat.current) netPointsMat.current.opacity = no;
    if (netLinesMat.current) netLinesMat.current.opacity = no * 0.4;

    // Digital object -> sphere
    const oo = curve(t, K.objOpacity);
    if (obj.current) {
      obj.current.visible = oo > 0.01;
      obj.current.scale.setScalar(curve(t, K.objScale));
      obj.current.rotation.y += delta * 0.6;
      obj.current.rotation.x += delta * 0.25;
    }
    if (objMat.current) objMat.current.opacity = oo;
    const cs = curve(t, K.core);
    if (core.current) {
      core.current.visible = cs > 0.01;
      core.current.scale.setScalar(Math.max(cs, 0.0001));
    }
    if (halo.current) halo.current.scale.setScalar(Math.max(cs * 1.6, 0.0001));
    if (haloMat.current) haloMat.current.opacity = curve(t, K.halo);

    // Rings
    const rs = curve(t, K.ring);
    ringGroups.current.forEach((g, i) => {
      if (!g) return;
      g.visible = rs > 0.01;
      g.scale.setScalar(Math.max(rs, 0.0001));
      g.rotation.y = time * RINGS[i].speed + t * (i + 1) * 1.1;
    });
    if (ringMat.current) ringMat.current.opacity = curve(t, K.ringOpacity);

    // Labels: styles written straight to the DOM.
    techEls.current.forEach((el, j) => {
      if (el) el.style.opacity = String(curve(t - j * 0.008, K.tech));
    });
    projEls.current.forEach((el, i) => {
      if (el) el.style.opacity = String(curve(t - i * 0.05, K.project));
    });

    // Project structures converge on the core at the end.
    const conv = sm(THREE.MathUtils.clamp((t - 0.78) / 0.17, 0, 1));
    structGroups.current.forEach((g, i) => {
      if (!g) return;
      const sc = curve(t - i * 0.04, K.structure);
      g.visible = sc > 0.01;
      g.scale.setScalar(Math.max(sc, 0.0001));
      g.position.set(BASES[i][0] * (1 - conv), BASES[i][1] * (1 - conv), BASES[i][2]);
      g.rotation.y = time * 0.35 + t * 2;
      g.rotation.x = time * 0.15;
    });

    // Camera path + subtle pointer parallax (fine pointers only)
    const px = fine ? s.pointer.x * 0.5 : 0;
    const py = fine ? s.pointer.y * 0.3 : 0;
    goal.set(Math.sin(t * Math.PI * 2) * 0.7 + px, curve(t, K.camY) + py, curve(t, K.camZ));
    camera.position.lerp(goal, 1 - Math.exp(-delta * 6));
    camera.lookAt(look.set(0, 0, 0));
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[0, 0, 0]} intensity={30} color="#00ff88" distance={14} />
      <pointLight position={[-5, 4, 5]} intensity={25} color="#00e5ff" />

      <group ref={dustGroup}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dust, 3]} />
          </bufferGeometry>
          <pointsMaterial ref={dustMat} size={0.035} color="#f1f5f9" transparent opacity={0} sizeAttenuation depthWrite={false} />
        </points>
      </group>

      <group ref={netGroup} visible={false}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[net, 3]} />
          </bufferGeometry>
          <pointsMaterial ref={netPointsMat} size={0.07} color="#00ff88" transparent opacity={0} sizeAttenuation depthWrite={false} toneMapped={false} />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[lines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial ref={netLinesMat} color="#00e5ff" transparent opacity={0} depthWrite={false} toneMapped={false} />
        </lineSegments>
      </group>

      <mesh ref={obj} scale={0.15}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshBasicMaterial ref={objMat} color="#00ff88" wireframe transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={core} scale={0.0001} visible={false}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color="#00ff88" toneMapped={false} />
      </mesh>
      <mesh ref={halo} scale={0.0001}>
        <sphereGeometry args={[0.9, 24, 24]} />
        <meshBasicMaterial ref={haloMat} color="#00ff88" transparent opacity={0} side={THREE.BackSide} depthWrite={false} toneMapped={false} />
      </mesh>

      {RINGS.map((r, i) => (
        <group key={r.radius} rotation={[r.tilt, 0, 0]}>
          <group ref={(g) => { ringGroups.current[i] = g; }} scale={0.0001} visible={false}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r.radius, 0.006, 6, 140]} />
              {i === 0 ? (
                <meshBasicMaterial ref={ringMat} color="#00e5ff" transparent opacity={0} toneMapped={false} />
              ) : (
                <meshBasicMaterial color="#00e5ff" transparent opacity={0.3} toneMapped={false} />
              )}
            </mesh>
            {techPlacement
              .map((p, j) => ({ ...p, j }))
              .filter((p) => p.ring === i)
              .map((p) => (
                <group key={p.label} position={[Math.cos(p.angle) * r.radius, 0, Math.sin(p.angle) * r.radius]}>
                  <mesh>
                    <icosahedronGeometry args={[0.07, 0]} />
                    <meshBasicMaterial color="#00ff88" toneMapped={false} />
                  </mesh>
                  <Html center position={[0, 0.3, 0]} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
                    <div ref={(el) => { techEls.current[p.j] = el; }} className={labelClass}>
                      {p.label}
                    </div>
                  </Html>
                </group>
              ))}
          </group>
        </group>
      ))}

      {structures.map((title, i) => (
        <group key={title} ref={(g) => { structGroups.current[i] = g; }} position={BASES[i]} scale={0.0001} visible={false}>
          <mesh>
            {i === 0 ? <torusKnotGeometry args={[0.55, 0.16, 96, 12]} /> : <boxGeometry args={[1.1, 1.1, 1.1, 2, 2, 2]} />}
            <meshStandardMaterial color="#062b1b" emissive={i === 0 ? "#00e5ff" : "#00ff88"} emissiveIntensity={0.8} roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh scale={1.35}>
            {i === 0 ? <torusKnotGeometry args={[0.55, 0.16, 48, 8]} /> : <boxGeometry args={[1.1, 1.1, 1.1, 2, 2, 2]} />}
            <meshBasicMaterial color={i === 0 ? "#00e5ff" : "#00ff88"} wireframe transparent opacity={0.25} toneMapped={false} />
          </mesh>
          <Html center position={[0, -1.25, 0]} style={{ pointerEvents: "none" }} zIndexRange={[10, 0]}>
            <div ref={(el) => { projEls.current[i] = el; }} className={labelClass}>
              {title}
            </div>
          </Html>
        </group>
      ))}
    </>
  );
}

export default function StoryScene({ active, reducedMotion: _reduced, ...props }: SceneProps & StorySceneProps) {
  void _reduced;
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.4, 9], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!touch-auto"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />
      <World {...props} />
    </Canvas>
  );
}

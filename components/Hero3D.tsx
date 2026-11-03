"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Generador con semilla: mismo campo de estrellas en cada render y sin llamadas impuras
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const NODES = [
  { color: "#3DE3FF", r: 2.5, speed: 0.35, tilt: 0.3, phase: 0 },
  { color: "#FFB547", r: 2.9, speed: 0.28, tilt: -0.5, phase: 1.6 },
  { color: "#FF6BD6", r: 2.2, speed: 0.42, tilt: 0.9, phase: 3.1 },
  { color: "#8C7BFF", r: 3.2, speed: 0.22, tilt: -0.15, phase: 4.7 },
];

function Scene({ reduced }: { reduced: boolean }) {
  const { size } = useThree();
  // Se usa el ancho de la ventana (no el del lienzo, que en escritorio es solo ~68%)
  const vw = typeof window !== "undefined" ? window.innerWidth : size.width;
  const mobile = vw < 768;
  const wide = vw >= 1024;
  const pos: [number, number, number] = mobile ? [0, 1.9, 0] : wide ? [0.7, 0, 0] : [0, 0.6, 0];
  const scale = mobile ? 0.55 : wide ? 0.75 : 0.7;
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lineRefs = useRef<(THREE.Line | null)[]>([]);

  const stars = useMemo(() => {
    const n = 900;
    const rand = seeded(27);
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 4 + rand() * 6;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      pos[i * 3 + 2] = r * Math.cos(ph);
    }
    return pos;
  }, []);

  const lines = useMemo(
    () =>
      NODES.map((n) => {
        const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
        const m = new THREE.LineBasicMaterial({ color: n.color, transparent: true, opacity: 0.55 });
        return new THREE.Line(g, m);
      }),
    []
  );

  useFrame((state, dt) => {
    const t = reduced ? 0 : state.clock.elapsedTime;
    const px = state.pointer.x;
    const py = state.pointer.y;
    if (group.current) {
      group.current.rotation.y += (px * 0.5 - group.current.rotation.y) * Math.min(1, dt * 2);
      group.current.rotation.x += (-py * 0.3 - group.current.rotation.x) * Math.min(1, dt * 2);
    }
    if (core.current) {
      core.current.rotation.x = t * 0.25;
      core.current.rotation.y = t * 0.35;
      const s = 1 + Math.sin(t * 1.6) * 0.04 + Math.hypot(px, py) * 0.08;
      core.current.scale.setScalar(s);
    }
    NODES.forEach((n, i) => {
      const a = t * n.speed + n.phase;
      const x = Math.cos(a) * n.r;
      const y = Math.sin(a) * n.r * Math.sin(n.tilt);
      const z = Math.sin(a) * n.r * Math.cos(n.tilt);
      const mesh = nodeRefs.current[i];
      if (mesh) mesh.position.set(x, y, z);
      const line = lineRefs.current[i];
      if (line) {
        const attr = line.geometry.getAttribute("position") as THREE.BufferAttribute;
        attr.setXYZ(1, x, y, z);
        attr.needsUpdate = true;
      }
    });
  });

  return (
    <group position={pos} scale={scale}>
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#7C5CFF" wireframe transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#E8ECFF" />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshBasicMaterial color="#7C5CFF" transparent opacity={0.18} />
      </mesh>

      {NODES.map((n, i) => (
        <group key={n.color}>
          <mesh ref={(el) => void (nodeRefs.current[i] = el)}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshBasicMaterial color={n.color} />
          </mesh>
          <primitive object={lines[i]} ref={(el: THREE.Line | null) => void (lineRefs.current[i] = el)} />
        </group>
      ))}

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#9AA4CF" size={0.03} sizeAttenuation transparent opacity={0.75} />
      </points>
    </group>
    </group>
  );
}

export default function Hero3D({ active = true }: { active?: boolean }) {
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 50 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <Scene reduced={reduced} />
    </Canvas>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildShapes, STAGE_COLORS } from "@/lib/morphShapes";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.9)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function Particles({ progress, count }: { progress: React.RefObject<number>; count: number }) {
  const { size } = useThree();
  const vw = typeof window !== "undefined" ? window.innerWidth : size.width;
  const mobile = vw < 768;
  const wide = vw >= 1024;

  const shapes = useMemo(() => buildShapes(count), [count]);
  const tex = useMemo(() => dotTexture(), []);
  const colors = useMemo(() => STAGE_COLORS.map((c) => new THREE.Color(c)), []);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(shapes[0]), 3));
    return g;
  }, [shapes]);
  const mat = useRef<THREE.PointsMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const cur = useRef(0);
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame((state, dt) => {
    cur.current += ((progress.current ?? 0) - cur.current) * Math.min(1, dt * 5);
    const p = cur.current;
    const s0 = Math.min(4, Math.floor(p));
    const frac = p - s0;
    const t = smooth(0.3, 0.7, frac); // mantiene cada forma antes de transformarse
    const burst = Math.sin(t * Math.PI); // dispersión a mitad de la transición
    const a = shapes[s0];
    const b = shapes[s0 + 1];
    const pos = geo.getAttribute("position") as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const k = i * 3;
      const wob = burst * 0.55;
      arr[k] = a[k] + (b[k] - a[k]) * t + Math.sin(time * 1.3 + i) * wob * 0.35;
      arr[k + 1] = a[k + 1] + (b[k + 1] - a[k + 1]) * t + Math.cos(time * 1.1 + i * 1.7) * wob * 0.35;
      arr[k + 2] = a[k + 2] + (b[k + 2] - a[k + 2]) * t + Math.sin(time + i * 0.7) * wob;
    }
    pos.needsUpdate = true;
    if (mat.current) {
      tmp.copy(colors[s0]).lerp(colors[s0 + 1], t);
      mat.current.color.copy(tmp);
    }
    if (group.current) {
      group.current.rotation.y += (state.pointer.x * 0.4 - group.current.rotation.y) * Math.min(1, dt * 3);
      group.current.rotation.x += (-state.pointer.y * 0.2 - group.current.rotation.x) * Math.min(1, dt * 3);
    }
  });

  const pos: [number, number, number] = mobile ? [0, 0.8, 0] : wide ? [1.9, 0, 0] : [0, 0.9, 0];
  const scale = mobile ? 0.62 : wide ? 0.95 : 0.7;

  return (
    <group position={pos} scale={scale}>
      <group ref={group}>
        <points geometry={geo}>
          <pointsMaterial
            ref={mat}
            size={mobile ? 0.11 : 0.085}
            sizeAttenuation
            map={tex}
            alphaMap={tex}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}

export default function MorphScene({
  progress,
  active,
}: {
  progress: React.RefObject<number>;
  active: boolean;
}) {
  const count = typeof window !== "undefined" && window.innerWidth < 768 ? 700 : 1400;
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 50 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <Particles progress={progress} count={count} />
    </Canvas>
  );
}

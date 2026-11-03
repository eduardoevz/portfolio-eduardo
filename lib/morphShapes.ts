// Formas objetivo del "momento 3D": cada forma es una nube de N puntos.
// Todas tienen exactamente N puntos para poder interpolar punto a punto.

export type Shape = Float32Array; // [x,y,z, x,y,z, ...]

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type P = [number, number, number];
type Prim = { w: number; pts: (n: number, r: () => number) => P[] };

const jz = (r: () => number) => (r() - 0.5) * 0.18;

const line = (x1: number, y1: number, x2: number, y2: number, w: number): Prim => ({
  w,
  pts: (n, r) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i + r() * 0.5) / n;
      return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, jz(r)] as P;
    }),
});

const rectOutline = (cx: number, cy: number, w: number, h: number, weight: number): Prim => ({
  w: weight,
  pts: (n, r) => {
    const per = 2 * (w + h);
    return Array.from({ length: n }, (_, i) => {
      let d = ((i + r() * 0.5) / n) * per;
      let x: number, y: number;
      if (d < w) { x = -w / 2 + d; y = -h / 2; }
      else if ((d -= w) < h) { x = w / 2; y = -h / 2 + d; }
      else if ((d -= h) < w) { x = w / 2 - d; y = h / 2; }
      else { d -= w; x = -w / 2; y = h / 2 - d; }
      return [cx + x, cy + y, jz(r)] as P;
    });
  },
});

const rectFill = (x0: number, y0: number, w: number, h: number, weight: number): Prim => ({
  w: weight,
  pts: (n, r) => Array.from({ length: n }, () => [x0 + r() * w, y0 + r() * h, jz(r)] as P),
});

const ring = (cx: number, cy: number, rad: number, weight: number): Prim => ({
  w: weight,
  pts: (n, r) =>
    Array.from({ length: n }, (_, i) => {
      const a = ((i + r() * 0.5) / n) * Math.PI * 2;
      return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, jz(r)] as P;
    }),
});

const triFill = (a: [number, number], b: [number, number], c: [number, number], weight: number): Prim => ({
  w: weight,
  pts: (n, r) =>
    Array.from({ length: n }, () => {
      let u = r(), v = r();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }
      return [a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v, jz(r)] as P;
    }),
});

function build(prims: Prim[], N: number, seed: number): Shape {
  const r = rng(seed);
  const total = prims.reduce((s, p) => s + p.w, 0);
  const all: P[] = [];
  prims.forEach((p, i) => {
    const n = i === prims.length - 1 ? N - all.length : Math.round((p.w / total) * N);
    all.push(...p.pts(Math.max(0, n), r));
  });
  while (all.length < N) all.push(all[all.length - 1]);
  all.length = N;
  // Mezcla para que las transiciones se vean como polvo que se reordena
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  const out = new Float32Array(N * 3);
  all.forEach((p, i) => out.set(p, i * 3));
  return out;
}

function sphere(N: number): Shape {
  const out = new Float32Array(N * 3);
  const r = rng(7);
  const R = 1.5;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    const k = R * (0.97 + r() * 0.06);
    out.set([Math.cos(th) * rad * k, y * k, Math.sin(th) * rad * k], i * 3);
  }
  return out;
}

export function buildShapes(N: number): Shape[] {
  // 0 núcleo → 1 apps → 2 marketing → 3 video → 4 automatización → 5 núcleo
  const apps = build(
    [
      rectOutline(-0.55, 0.1, 3.1, 2.1, 90),
      line(-2.1, 0.75, 1, 0.75, 22),
      line(-1.9, 0.2, -0.1, 0.2, 14),
      line(-1.9, -0.2, 0.4, -0.2, 14),
      line(-1.9, -0.6, -0.5, -0.6, 14),
      rectOutline(2.15, -0.2, 1, 1.9, 50),
      line(1.8, 0.4, 2.5, 0.4, 10),
      line(1.8, 0.0, 2.5, 0.0, 10),
    ],
    N,
    11
  );
  const heights = [0.7, 1.3, 1.0, 2.0, 2.8];
  const marketing = build(
    [
      ...heights.map((h, i) => rectFill(-1.9 + i * 0.85, -1.35, 0.55, h, 30 + h * 14)),
      line(-2.3, -1.4, 2.3, -1.4, 30),
      line(-1.6, -0.3, -0.7, 0.2, 10),
      line(-0.7, 0.2, 0.2, -0.05, 10),
      line(0.2, -0.05, 1.0, 0.9, 10),
      line(1.0, 0.9, 2.0, 1.9, 12),
    ],
    N,
    13
  );
  const video = build(
    [
      rectOutline(0, 0.2, 3.8, 2.2, 100),
      triFill([-0.35, 0.65], [-0.35, -0.25], [0.5, 0.2], 60),
      line(-1.9, -1.4, 1.9, -1.4, 40),
      line(-0.4, -1.65, -0.4, -1.15, 12),
    ],
    N,
    17
  );
  const nodes: [number, number][] = [[-2.1, 0], [-0.7, 0.95], [-0.7, -0.95], [0.8, 0], [2.2, 0]];
  const automation = build(
    [
      ...nodes.map(([x, y]) => ring(x, y, 0.38, 40)),
      line(-1.75, 0.15, -1.05, 0.8, 18),
      line(-1.75, -0.15, -1.05, -0.8, 18),
      line(-0.35, 0.8, 0.5, 0.2, 18),
      line(-0.35, -0.8, 0.5, -0.2, 18),
      line(1.2, 0, 1.8, 0, 14),
    ],
    N,
    19
  );
  const core = sphere(N);
  return [core, apps, marketing, video, automation, core];
}

export const STAGE_COLORS = ["#7C5CFF", "#3DE3FF", "#FFB547", "#FF6BD6", "#8C7BFF", "#7C5CFF"];

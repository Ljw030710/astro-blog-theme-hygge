import { createPRNG, HARMONIC_INTERVALS, pointsToPath, type PRNG } from './prng';
import type { MotifRenderResult, SvgCurve, SvgNode } from './preludes';

export interface CodaFamilySpec {
  code: string;
  id: string;
  nameEn: string;
  nameZh: string;
  formula: string;
  wideAxis?: boolean;
  generate(rng: PRNG, box: { cx: number; cy: number; r: number }): {
    curves: SvgCurve[];
    nodes?: SvgNode[];
    formulaOverride?: string;
  };
}

const CODA_REGISTRY: CodaFamilySpec[] = [];

/** Pluggable registration API: register new mathematical coda medallions anytime */
export function registerCoda(spec: CodaFamilySpec): void {
  CODA_REGISTRY.push(spec);
}

export function getCodaFamilies(): readonly CodaFamilySpec[] {
  return CODA_REGISTRY;
}

// C-01: Damped Lissajous Knot (阻尼利萨如尾结)
registerCoda({
  code: 'C-01',
  id: 'lissajous-knot',
  nameEn: 'CODA KNOT',
  nameZh: '阻尼利萨如尾结',
  formula: 'e^{-γt}(sin at, sin bt) · 5:4',
  generate(rng, { cx, cy, r }) {
    const pairs: Array<[number, number]> = [
      [3, 4],
      [5, 4],
      [3, 5],
      [5, 6],
    ];
    const [a, b] = rng.pick(pairs);
    const phi = rng.range(0.35, 1.25);
    const decay = rng.range(0.055, 0.085);
    const N = 420;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 6;
      const d = Math.exp(-decay * t);
      pts.push([cx + r * 1.25 * d * Math.sin(a * t + phi), cy - r * 0.88 * d * Math.sin(b * t)]);
    }
    return {
      curves: [{ d: pointsToPath(pts), tier: 'primary', strokeWidth: 0.92, opacity: 0.9 }],
      nodes: [{ cx, cy, r: 2.0, accent: true }],
      formulaOverride: `e^{-γt}(sin ${a}t, sin ${b}t) · ${a}:${b}`,
    };
  },
});

// C-02: Rational Polar Rose Medallion (有理数极坐标玫瑰)
registerCoda({
  code: 'C-02',
  id: 'harmonic-rose',
  nameEn: 'HARMONIC ROSE',
  nameZh: '有理数极坐标玫瑰',
  formula: 'r = cos(p/q · θ)',
  generate(rng, { cx, cy, r }) {
    const ratios: Array<[number, number]> = [
      [5, 3],
      [7, 3],
      [4, 3],
      [5, 2],
      [7, 4],
    ];
    const [p, q] = rng.pick(ratios);
    const rot = rng.range(0, Math.PI);
    const maxTheta = Math.PI * 2 * q;
    const N = 360;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const th = (i / N) * maxTheta;
      const rad = r * 0.98 * Math.cos((p / q) * th);
      pts.push([cx + rad * Math.cos(th + rot), cy + rad * Math.sin(th + rot)]);
    }
    return {
      curves: [{ d: pointsToPath(pts), tier: 'primary', strokeWidth: 0.95, opacity: 0.92 }],
      nodes: [{ cx, cy, r: 2.0, accent: true }],
      formulaOverride: `r = cos(${p}/${q} · θ)`,
    };
  },
});

// C-03: Hypotrochoid Spirograph Star (内旋轮繁花星徽)
registerCoda({
  code: 'C-03',
  id: 'hypotrochoid',
  nameEn: 'HYPOTROCHOID SEAL',
  nameZh: '旋轮繁花徽章',
  formula: 'HYPO(R, r, d)',
  generate(rng, { cx, cy, r }) {
    const presets: Array<[number, number, number]> = [
      [7, 3, 2.8],
      [8, 3, 2.6],
      [9, 4, 3.2],
      [11, 4, 3.5],
    ];
    const [R, rr, d] = rng.pick(presets);
    const norm = (R - rr) + d;
    const rot = rng.range(0, Math.PI);
    const N = 420;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2 * rr;
      const x = ((R - rr) * Math.cos(t) + d * Math.cos(((R - rr) / rr) * t)) / norm;
      const y = ((R - rr) * Math.sin(t) - d * Math.sin(((R - rr) / rr) * t)) / norm;
      const xr = x * Math.cos(rot) - y * Math.sin(rot);
      const yr = x * Math.sin(rot) + y * Math.cos(rot);
      pts.push([cx + r * 1.02 * xr, cy + r * 1.02 * yr]);
    }
    return {
      curves: [{ d: pointsToPath(pts), tier: 'primary', strokeWidth: 0.88, opacity: 0.9 }],
      nodes: [{ cx, cy, r: 2.0, accent: true }],
      formulaOverride: `HYPO(${R}, ${rr}) · d/r = ${(d / rr).toFixed(2)}`,
    };
  },
});

// C-04: 3D Projected Torus Knot (3D 环面编织纽结)
registerCoda({
  code: 'C-04',
  id: 'torus-knot',
  nameEn: 'TORUS KNOT',
  nameZh: '3D 环面编织纽结',
  formula: 'T(p, q) · tilt = 0.58',
  generate(rng, { cx, cy, r }) {
    const knots: Array<[number, number]> = [
      [2, 3],
      [2, 5],
      [3, 4],
      [3, 5],
    ];
    const [p, q] = rng.pick(knots);
    const tilt = rng.range(0.52, 0.72);
    const rot = rng.range(0, Math.PI);
    const N = 360;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2;
      const rad = 0.65 + 0.32 * Math.cos(q * t);
      const x3 = rad * Math.cos(p * t + rot);
      const y3 = rad * Math.sin(p * t + rot);
      const z3 = 0.34 * Math.sin(q * t);
      const xp = x3;
      const yp = y3 * Math.cos(tilt) - z3 * Math.sin(tilt);
      pts.push([cx + r * 1.08 * xp, cy + r * 0.92 * yp]);
    }
    return {
      curves: [{ d: pointsToPath(pts), tier: 'primary', strokeWidth: 0.98, opacity: 0.92 }],
      nodes: [{ cx, cy, r: 2.0, accent: true }],
      formulaOverride: `T(${p}, ${q}) · tilt = ${tilt.toFixed(2)}`,
    };
  },
});

// C-05: Fermat Phyllotaxis Spiral (费马叶序涡旋印章)
registerCoda({
  code: 'C-05',
  id: 'fermat-spiral',
  nameEn: 'PHYLLOTAXIS SEAL',
  nameZh: '费马叶序涡旋印章',
  formula: 'r_n = c√n, θ_n = n · 137.508°',
  generate(rng, { cx, cy, r }) {
    const count = rng.int(72, 96);
    const golden = 2.399963229728653; // 137.50776° in radians
    const offset = rng.range(0, Math.PI * 2);
    const nodes: SvgNode[] = [{ cx, cy, r: 2.1, accent: true }];
    const spiralA: Array<[number, number]> = [];
    const spiralB: Array<[number, number]> = [];

    for (let n = 1; n <= count; n++) {
      const rad = r * 0.98 * Math.sqrt(n / count);
      const th = n * golden + offset;
      const px = cx + rad * Math.cos(th);
      const py = cy + rad * Math.sin(th);
      nodes.push({
        cx: px,
        cy: py,
        r: 0.7 + (1 - n / count) * 0.55,
        opacity: 0.35 + (1 - n / count) * 0.55,
      });
      if (n % 5 === 0) spiralA.push([px, py]);
      if (n % 8 === 0) spiralB.push([px, py]);
    }
    return {
      curves: [
        { d: pointsToPath(spiralA), tier: 'tertiary', strokeWidth: 0.6, opacity: 0.38 },
        { d: pointsToPath(spiralB), tier: 'secondary', strokeWidth: 0.68, opacity: 0.48 },
      ],
      nodes,
    };
  },
});

// C-06: Damped Cardinal Sine (衰减辛克余韵)
registerCoda({
  code: 'C-06',
  id: 'sinc-decay',
  nameEn: 'SINC DECAY',
  nameZh: '衰减辛克余韵',
  formula: 'sinc(k Δx) · e^{-αx²}',
  wideAxis: true,
  generate(rng, { cx, cy, r }) {
    const k = rng.range(14, 21);
    const alpha = rng.range(3.2, 5.2);
    const halfSpan = 138;
    const N = 240;
    const pts: Array<[number, number]> = [];
    const ghost: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const u = (i / N - 0.5) * 2;
      const x = cx + u * halfSpan;
      const kx = k * u;
      const sinc = Math.abs(kx) < 1e-5 ? 1 : Math.sin(kx) / kx;
      const env = Math.exp(-alpha * u * u);
      pts.push([x, cy - r * 0.88 * sinc * env]);
      ghost.push([x, cy + r * 0.42 * sinc * env]);
    }
    return {
      curves: [
        { d: pointsToPath(ghost), tier: 'tertiary', strokeWidth: 0.68, opacity: 0.42 },
        { d: pointsToPath(pts), tier: 'primary', strokeWidth: 1.12, opacity: 0.95 },
      ],
      nodes: [{ cx, cy: cy - r * 0.88, r: 2.1, accent: true }],
    };
  },
});

// C-07: Mirror Astroid Seal (镜像星形线印章)
registerCoda({
  code: 'C-07',
  id: 'mirror-astroid',
  nameEn: 'ASTROID SEAL',
  nameZh: '镜像星形线印章',
  formula: '|x|^{2/3} + |y|^{2/3} = r^{2/3}',
  generate(rng, { cx, cy, r }) {
    const curves: SvgCurve[] = [];
    const layers = 4;
    const rotBase = rng.range(-0.14, 0.14);
    const N = 200;
    for (let l = 0; l < layers; l++) {
      const scale = 1 - l * 0.2;
      const rot = rotBase * (l - 1.5);
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * Math.PI * 2;
        const x = Math.pow(Math.cos(t), 3) * r * 1.18 * scale;
        const y = Math.pow(Math.sin(t), 3) * r * 0.95 * scale;
        pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
      }
      curves.push({
        d: pointsToPath(pts),
        tier: l === 0 ? 'primary' : l === 1 ? 'secondary' : 'tertiary',
        strokeWidth: l === 0 ? 1.05 : 0.7,
        opacity: 0.92 - l * 0.18,
      });
    }
    return {
      curves,
      nodes: [{ cx, cy, r: 2.1, accent: true }],
    };
  },
});

export function generateCoda(key: string, familyId?: string): MotifRenderResult {
  const rng = createPRNG(`coda:${key}`);
  const interval = rng.pick(HARMONIC_INTERVALS);
  const family =
    (familyId && CODA_REGISTRY.find((f) => f.id === familyId || f.code === familyId)) ||
    rng.pick(CODA_REGISTRY);

  const W = 440;
  const H = 88;
  const cx = W / 2;
  const cy = H / 2;
  const r = 28;

  const { curves, nodes = [], formulaOverride } = family.generate(rng, { cx, cy, r });

  const axisLines = family.wideAxis
    ? [
        { x1: cx - 142, y1: cy, x2: cx + 142, y2: cy },
        { x1: cx - 142, y1: cy - 4.5, x2: cx - 142, y2: cy + 4.5 },
        { x1: cx + 142, y1: cy - 4.5, x2: cx + 142, y2: cy + 4.5 },
      ]
    : [
        { x1: cx - 138, y1: cy, x2: cx - 44, y2: cy },
        { x1: cx + 44, y1: cy, x2: cx + 138, y2: cy },
        { x1: cx - 138, y1: cy - 4.5, x2: cx - 138, y2: cy + 4.5 },
        { x1: cx + 138, y1: cy - 4.5, x2: cx + 138, y2: cy + 4.5 },
      ];

  return {
    code: family.code,
    id: family.id,
    nameEn: family.nameEn,
    nameZh: family.nameZh,
    formula: formulaOverride || family.formula,
    intervalLatin: interval.latin,
    intervalRatio: interval.ratio,
    hexBadge: rng.hexBadge,
    viewBox: `0 0 ${W} ${H}`,
    axisLines,
    curves,
    nodes,
  };
}

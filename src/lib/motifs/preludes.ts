import { createPRNG, HARMONIC_INTERVALS, pointsToPath, type PRNG } from './prng';

export interface SvgCurve {
  d: string;
  tier: 'primary' | 'secondary' | 'tertiary';
  strokeWidth?: number;
  opacity?: number;
  dasharray?: string;
}

export interface SvgNode {
  cx: number;
  cy: number;
  r: number;
  accent?: boolean;
  opacity?: number;
}

export interface MotifRenderResult {
  code: string;
  id: string;
  nameEn: string;
  nameZh: string;
  formula: string;
  intervalLatin: string;
  intervalRatio: string;
  hexBadge: string;
  viewBox: string;
  axisLines: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  curves: SvgCurve[];
  nodes: SvgNode[];
}

export interface PreludeFamilySpec {
  code: string;
  id: string;
  nameEn: string;
  nameZh: string;
  formula: string;
  generate(rng: PRNG, box: { x0: number; x1: number; cy: number; amp: number }): {
    curves: SvgCurve[];
    nodes?: SvgNode[];
    formulaOverride?: string;
  };
}

const PRELUDE_REGISTRY: PreludeFamilySpec[] = [];

/** Pluggable registration API: register new mathematical prelude families anytime */
export function registerPrelude(spec: PreludeFamilySpec): void {
  PRELUDE_REGISTRY.push(spec);
}

export function getPreludeFamilies(): readonly PreludeFamilySpec[] {
  return PRELUDE_REGISTRY;
}

// P-01: Chebyshev Fan (切比雪夫多项式扇)
registerPrelude({
  code: 'P-01',
  id: 'chebyshev-fan',
  nameEn: 'CHEBYSHEV FAN',
  nameZh: '切比雪夫多项式扇',
  formula: 'T_n(cos θ) = cos(nθ), n ∈ {2..7} · sin²θ',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const baseN = rng.int(2, 3);
    const count = 5;
    const phaseShift = rng.range(-0.28, 0.28);
    const N = 260;
    for (let k = 0; k < count; k++) {
      const n = baseN + k;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const x = x0 + u * (x1 - x0);
        const theta = u * Math.PI;
        const env = Math.pow(Math.sin(theta), 1.85);
        const y = cy - amp * env * Math.cos(n * (theta * 2.0) + phaseShift * (k - 2));
        pts.push([x, y]);
      }
      curves.push({
        d: pointsToPath(pts),
        tier: k === count - 1 ? 'primary' : k >= 2 ? 'secondary' : 'tertiary',
        strokeWidth: k === count - 1 ? 1.15 : 0.75,
        opacity: 0.35 + (k / count) * 0.6,
      });
    }
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-02: Phase Braid (谐波相位编织)
registerPrelude({
  code: 'P-02',
  id: 'phase-braid',
  nameEn: 'HARMONIC BRAID',
  nameZh: '谐波相位编织',
  formula: 'y_k(u) = sin²(πu) · [sin(kθ + φ_k) + 0.38 sin(2kθ)]',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const strands = 7;
    const freq = rng.range(2.4, 3.6);
    const spread = rng.range(0.45, 0.85);
    const N = 240;
    for (let s = 0; s < strands; s++) {
      const phi = (s - (strands - 1) / 2) * spread;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const x = x0 + u * (x1 - x0);
        const env = Math.pow(Math.sin(Math.PI * u), 1.65);
        const th = u * Math.PI * 2 * freq;
        const y = cy - amp * 0.82 * env * (Math.sin(th + phi) + 0.36 * Math.sin(2 * th - phi * 0.7));
        pts.push([x, y]);
      }
      const isCenter = s === Math.floor(strands / 2);
      curves.push({
        d: pointsToPath(pts),
        tier: isCenter ? 'primary' : s % 2 === 0 ? 'secondary' : 'tertiary',
        strokeWidth: isCenter ? 1.2 : 0.72,
        opacity: isCenter ? 0.95 : 0.48,
      });
    }
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-03: Gaussian Wave Packet (高斯包络波包)
registerPrelude({
  code: 'P-03',
  id: 'wave-packet',
  nameEn: 'WAVE PACKET',
  nameZh: '高斯包络波包',
  formula: 'ψ(x) = e^{-αx²}[cos(k₁x) + 0.42 cos(k₂x)]',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const k1 = rng.range(13, 19);
    const k2 = k1 * rng.range(1.45, 1.85);
    const alpha = rng.range(6.5, 9.5);
    const phase = rng.range(0, Math.PI);
    const N = 300;
    const mainPts: Array<[number, number]> = [];
    const quadPts: Array<[number, number]> = [];
    const envUp: Array<[number, number]> = [];
    const envDn: Array<[number, number]> = [];

    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const t = (u - 0.5) * 2;
      const x = x0 + u * (x1 - x0);
      const env = Math.exp(-alpha * t * t);
      const re = env * (Math.cos(k1 * t + phase) + 0.42 * Math.cos(k2 * t)) / 1.42;
      const im = env * (Math.sin(k1 * t + phase) + 0.42 * Math.sin(k2 * t)) / 1.42;
      mainPts.push([x, cy - amp * re]);
      quadPts.push([x, cy - amp * 0.72 * im]);
      envUp.push([x, cy - amp * env]);
      envDn.push([x, cy + amp * env]);
    }
    curves.push({ d: pointsToPath(envUp), tier: 'tertiary', strokeWidth: 0.65, dasharray: '2.5 3', opacity: 0.45 });
    curves.push({ d: pointsToPath(envDn), tier: 'tertiary', strokeWidth: 0.65, dasharray: '2.5 3', opacity: 0.45 });
    curves.push({ d: pointsToPath(quadPts), tier: 'secondary', strokeWidth: 0.78, opacity: 0.52 });
    curves.push({ d: pointsToPath(mainPts), tier: 'primary', strokeWidth: 1.25, opacity: 0.96 });
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-04: Recaman Slur Arcs (雷卡曼连音弧谱)
registerPrelude({
  code: 'P-04',
  id: 'recaman-arcs',
  nameEn: 'HARMONIC SLURS',
  nameZh: '雷卡曼连音弧谱',
  formula: 'a_n = a_{n-1} ∓ n · ANTIPHONAL (a_0 = 0, N = 28)',
  generate(rng, { x0, x1, cy, amp }) {
    const steps = rng.int(24, 30);
    const startOffset = rng.int(0, 3);
    const seq: number[] = [startOffset];
    const seen = new Set<number>([startOffset]);
    let cur = startOffset;
    for (let n = 1; n <= steps; n++) {
      const back = cur - n;
      if (back > 0 && !seen.has(back)) {
        cur = back;
      } else {
        cur = cur + n;
      }
      seq.push(cur);
      seen.add(cur);
    }
    const maxVal = Math.max(...seq, 1);
    const pad = 18;
    const span = x1 - x0 - pad * 2;
    const curves: SvgCurve[] = [];

    for (let i = 1; i < seq.length; i++) {
      const a = x0 + pad + (seq[i - 1]! / maxVal) * span;
      const b = x0 + pad + (seq[i]! / maxVal) * span;
      const left = Math.min(a, b);
      const right = Math.max(a, b);
      const rx = (right - left) / 2;
      const ry = Math.min(amp * 0.95, rx * 0.62);
      const upper = i % 2 === 1;
      const sweep = upper ? 1 : 0;
      const d = `M ${left.toFixed(2)} ${cy.toFixed(2)} A ${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 ${sweep} ${right.toFixed(2)} ${cy.toFixed(2)}`;
      curves.push({
        d,
        tier: i > seq.length - 7 ? 'primary' : i % 2 === 0 ? 'secondary' : 'tertiary',
        strokeWidth: i > seq.length - 5 ? 1.05 : 0.78,
        opacity: 0.38 + (i / seq.length) * 0.55,
      });
    }
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-05: 3D Ruled Helicoid Ribbon (3D 直纹螺旋纽带)
registerPrelude({
  code: 'P-05',
  id: 'ruled-helicoid',
  nameEn: 'RULED HELICOID',
  nameZh: '3D 直纹螺旋纽带',
  formula: 'r(u, v) = (uL, v cos ωu, v sin ωu) · τ = 2.5π',
  generate(rng, { x0, x1, cy, amp }) {
    const twists = rng.range(2.1, 3.1) * Math.PI;
    const phase = rng.range(0, Math.PI);
    const tilt = rng.range(0.22, 0.35);
    const rulings = 64;
    const curves: SvgCurve[] = [];
    const edgeA: Array<[number, number]> = [];
    const edgeB: Array<[number, number]> = [];
    const N = 220;

    const project = (u: number, v: number): [number, number] => {
      const env = Math.pow(Math.sin(Math.PI * u), 0.75);
      const ang = twists * u + phase;
      const x = x0 + 10 + u * (x1 - x0 - 20) + v * env * 12 * Math.sin(ang) * tilt;
      const y = cy - v * env * amp * 0.88 * Math.cos(ang);
      return [x, y];
    };

    for (let r = 1; r < rulings; r++) {
      const u = r / rulings;
      const p1 = project(u, -1);
      const p2 = project(u, 1);
      curves.push({
        d: `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} L ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`,
        tier: 'tertiary',
        strokeWidth: 0.62,
        opacity: 0.44,
      });
    }

    for (let i = 0; i <= N; i++) {
      const u = i / N;
      edgeA.push(project(u, 1));
      edgeB.push(project(u, -1));
    }
    curves.push({ d: pointsToPath(edgeB), tier: 'secondary', strokeWidth: 0.95, opacity: 0.78 });
    curves.push({ d: pointsToPath(edgeA), tier: 'primary', strokeWidth: 1.2, opacity: 0.96 });
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-06: Rankine Dipole Potential Streamlines (复势流线与兰金涡核)
registerPrelude({
  code: 'P-06',
  id: 'dipole-stream',
  nameEn: 'POTENTIAL FLOW',
  nameZh: '复势流线与兰金涡核',
  formula: 'ψ(x, y) = Uy - μy / (x² + y²) · RANKINE',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const R = rng.range(0.32, 0.44); // doublet radius in normalized coords
    const cx = (x0 + x1) / 2;
    const halfW = (x1 - x0) / 2 - 8;
    const levels = [-0.72, -0.48, -0.28, -0.13, -0.04, 0.04, 0.13, 0.28, 0.48, 0.72];
    const N = 220;

    for (let idx = 0; idx < levels.length; idx++) {
      const c = levels[idx]!;
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= N; i++) {
        const xn = -2.4 + (i / N) * 4.8;
        // Solve y - R^2 * y / (xn^2 + y^2) = c iteratively in upper/lower half plane
        let yn = c;
        const sign = c >= 0 ? 1 : -1;
        yn = sign * Math.max(Math.abs(c), Math.abs(xn) < R ? Math.sqrt(Math.max(0.001, R * R - xn * xn)) + 0.04 : 0.02);
        for (let it = 0; it < 14; it++) {
          const r2 = xn * xn + yn * yn;
          const f = yn * (1 - (R * R) / r2) - c;
          const df = 1 - (R * R * (xn * xn - yn * yn)) / (r2 * r2);
          yn -= f / (Math.abs(df) < 1e-4 ? 1e-4 : df);
        }
        const taper = Math.pow(Math.sin(Math.PI * (i / N)), 0.35);
        const px = cx + (xn / 2.4) * halfW;
        const py = cy - yn * amp * 1.05 * taper;
        pts.push([px, py]);
      }
      const nearCore = Math.abs(c) < 0.15;
      curves.push({
        d: pointsToPath(pts),
        tier: nearCore ? 'primary' : Math.abs(c) < 0.35 ? 'secondary' : 'tertiary',
        strokeWidth: nearCore ? 1.1 : 0.72,
        opacity: nearCore ? 0.92 : 0.48,
      });
    }
    return {
      curves,
      nodes: [
        { cx: cx - (R / 2.4) * halfW, cy, r: 1.8, opacity: 0.65 },
        { cx: cx + (R / 2.4) * halfW, cy, r: 1.8, opacity: 0.65 },
        { cx, cy, r: 2.4, accent: true },
      ],
    };
  },
});

// P-07: Lissajous Harmonograph Frieze (扫频利萨如卷轴)
registerPrelude({
  code: 'P-07',
  id: 'lissajous-frieze',
  nameEn: 'HARMONOGRAPH SCROLL',
  nameZh: '扫频利萨如卷轴',
  formula: '(uL + r sin(at + φ), r sin(bt)) · 3:2',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const cycles = rng.range(5.5, 7.5);
    const phi = rng.range(0.3, 1.2);
    const rx = (x1 - x0) * 0.055;
    const N = 420;

    for (let layer = 0; layer < 2; layer++) {
      const pts: Array<[number, number]> = [];
      const layerPhi = phi + layer * 0.42;
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const env = Math.pow(Math.sin(Math.PI * u), 1.15);
        const t = u * Math.PI * 2 * cycles;
        const x = x0 + 24 + u * (x1 - x0 - 48) + rx * env * Math.sin(3 * t + layerPhi);
        const y = cy - amp * 0.86 * env * Math.sin(2 * t);
        pts.push([x, y]);
      }
      curves.push({
        d: pointsToPath(pts),
        tier: layer === 0 ? 'primary' : 'tertiary',
        strokeWidth: layer === 0 ? 1.05 : 0.68,
        opacity: layer === 0 ? 0.9 : 0.42,
      });
    }
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

// P-08: Dispersive Airy Chirp (艾里频散色散波列)
registerPrelude({
  code: 'P-08',
  id: 'airy-chirp',
  nameEn: 'DISPERSIVE CHIRP',
  nameZh: '艾里频散色散波列',
  formula: 'φ(u) = A(u) sin(ω u^{2.4} + φ) · ACCEL →',
  generate(rng, { x0, x1, cy, amp }) {
    const curves: SvgCurve[] = [];
    const omega = rng.range(34, 48);
    const power = rng.range(2.15, 2.65);
    const reverse = rng.next() > 0.5;
    const strands = 5;
    const N = 340;

    for (let s = 0; s < strands; s++) {
      const pts: Array<[number, number]> = [];
      const phase = s * 0.48;
      for (let i = 0; i <= N; i++) {
        const uRaw = i / N;
        const u = reverse ? 1 - uRaw : uRaw;
        const x = x0 + uRaw * (x1 - x0);
        const env = Math.pow(Math.sin(Math.PI * uRaw), 1.35) * (0.65 + 0.35 * (1 - u * 0.3));
        const y = cy - amp * 0.88 * env * Math.sin(omega * Math.pow(u, power) + phase);
        pts.push([x, y]);
      }
      const isMain = s === 2;
      curves.push({
        d: pointsToPath(pts),
        tier: isMain ? 'primary' : s % 2 === 1 ? 'secondary' : 'tertiary',
        strokeWidth: isMain ? 1.15 : 0.68,
        opacity: isMain ? 0.94 : 0.42,
      });
    }
    return { curves, nodes: [{ cx: (x0 + x1) / 2, cy, r: 2.3, accent: true }] };
  },
});

export function generatePrelude(key: string, familyId?: string): MotifRenderResult {
  const rng = createPRNG(`prelude:${key}`);
  const interval = rng.pick(HARMONIC_INTERVALS);
  const family =
    (familyId && PRELUDE_REGISTRY.find((f) => f.id === familyId || f.code === familyId)) ||
    rng.pick(PRELUDE_REGISTRY);

  const W = 680;
  const H = 104;
  const x0 = 14;
  const x1 = W - 14;
  const cy = H / 2;
  const amp = 37;

  const { curves, nodes = [], formulaOverride } = family.generate(rng, { x0, x1, cy, amp });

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
    axisLines: [
      { x1: x0, y1: cy, x2: x1, y2: cy },
      { x1: x0, y1: cy - 6, x2: x0, y2: cy + 6 },
      { x1: x1, y1: cy - 6, x2: x1, y2: cy + 6 },
    ],
    curves,
    nodes,
  };
}

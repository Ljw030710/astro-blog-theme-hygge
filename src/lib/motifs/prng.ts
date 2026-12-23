/**
 * 31-bit Park-Miller Lehmer PRNG (MINSTD)
 * Deterministic cross-platform generator: X_{n+1} = (16807 * X_n) mod (2^31 - 1)
 */
const MOD = 2147483647;
const MUL = 16807;

export interface PRNG {
  seed: number;
  hexBadge: string;
  next(): number; // [0, 1)
  range(min: number, max: number): number;
  int(min: number, max: number): number; // inclusive
  pick<T>(arr: readonly T[]): T;
}

export function hashKeyToSeed(key: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  let state = (h % (MOD - 1)) + 1;
  // Warm up 5 rounds through Park-Miller
  for (let i = 0; i < 5; i++) {
    state = Number((BigInt(state) * BigInt(MUL)) % BigInt(MOD));
  }
  return state;
}

export function createPRNG(key: string): PRNG {
  const initialSeed = hashKeyToSeed(key || 'iolzyy-default');
  let state = initialSeed;
  const hexBadge = '#' + ((initialSeed & 0xffff) | 0x1000).toString(16).toUpperCase().slice(-4);

  const next = (): number => {
    state = Number((BigInt(state) * BigInt(MUL)) % BigInt(MOD));
    return (state - 1) / (MOD - 1);
  };

  return {
    seed: initialSeed,
    hexBadge,
    next,
    range(min: number, max: number) {
      return min + next() * (max - min);
    },
    int(min: number, max: number) {
      return Math.floor(min + next() * (max - min + 1));
    },
    pick<T>(arr: readonly T[]): T {
      return arr[Math.floor(next() * arr.length)]!;
    },
  };
}

export interface HarmonicInterval {
  latin: string;
  ratio: string;
}

export const HARMONIC_INTERVALS: readonly HarmonicInterval[] = [
  { latin: 'OCTAVA', ratio: '2:1' },
  { latin: 'QUINTA', ratio: '3:2' },
  { latin: 'QUARTA', ratio: '4:3' },
  { latin: 'TERTIA MAJ.', ratio: '5:4' },
  { latin: 'TERTIA MIN.', ratio: '6:5' },
  { latin: 'SEPTIMA HARM.', ratio: '7:4' },
  { latin: 'TONUS MAJ.', ratio: '9:8' },
  { latin: 'SEXTAM MAJ.', ratio: '5:3' },
];

export function pointsToPath(pts: ReadonlyArray<readonly [number, number]>): string {
  if (pts.length === 0) return '';
  let d = `M ${pts[0]![0].toFixed(2)} ${pts[0]![1].toFixed(2)}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i]![0].toFixed(2)} ${pts[i]![1].toFixed(2)}`;
  }
  return d;
}

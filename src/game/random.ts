// Deterministic Seeded PRNG (FNV-1a hash + Mulberry32)

export function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createPrng(seed: string): () => number {
  let a = hashSeed(seed) || 1;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class SeededRandom {
  public readonly seed: string;
  private rng: () => number;

  constructor(seed: string) {
    this.seed = seed;
    this.rng = createPrng(seed);
  }

  /** Returns float in [0, 1) */
  next(): number {
    return this.rng();
  }

  /** Returns integer in [min, max] inclusive */
  nextInt(min: number, max: number): number {
    if (max <= min) return min;
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /** Returns true with probability p in [0, 1] */
  chance(probability: number): boolean {
    return this.next() < probability;
  }

  /** Picks one item from a non-empty array */
  pick<T>(items: readonly T[]): T {
    if (items.length === 0) {
      throw new Error('Cannot pick from an empty array');
    }
    return items[Math.floor(this.next() * items.length)];
  }

  /** Picks an item using positive weights */
  pickWeighted<T>(items: readonly { item: T; weight: number }[]): T {
    if (items.length === 0) {
      throw new Error('Cannot pickWeighted from an empty array');
    }
    const totalWeight = items.reduce((sum, entry) => sum + Math.max(0, entry.weight), 0);
    if (totalWeight <= 0) {
      return items[0].item;
    }
    let roll = this.next() * totalWeight;
    for (const entry of items) {
      const w = Math.max(0, entry.weight);
      if (roll < w) {
        return entry.item;
      }
      roll -= w;
    }
    return items[items.length - 1].item;
  }

  /** Returns a new shuffled copy of the array (Fisher-Yates) */
  shuffle<T>(items: readonly T[]): T[] {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }
}

export function generateSeedString(): string {
  const prefixes = ['NOCT', 'ELEV', 'ROOM', 'SHFT', 'DUSK', 'MIST'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const num = Math.floor(1000 + Math.random() * 9000);
  const suffix = Math.random().toString(36).substring(2, 4).toUpperCase();
  return `${prefix}-${num}${suffix}`;
}

export function generateRunId(seed: string): string {
  const rng = new SeededRandom(`${seed}-RUNID`);
  const hex = rng.nextInt(0x1000, 0xffff).toString(16).toUpperCase();
  return `RUN-${hex}`;
}

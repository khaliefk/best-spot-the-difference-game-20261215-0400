// Seeded randomness: both panels must grow identical detail, so every
// scatter (stars, grain, leaves, rain) draws from the same seed each paint.
export function mulberry(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function pick(rand, list) { return list[Math.floor(rand() * list.length) % list.length]; }
export function range(rand, lo, hi) { return lo + rand() * (hi - lo); }

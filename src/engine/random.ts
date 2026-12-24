/**
 * Repeatable random numbers (the public-domain "mulberry32" method).
 * Returns a value from 0 up to 1, and the position to use next time.
 */
export function random(position: number): { value: number; next: number } {
  const next = (position + 0x6d2b79f5) >>> 0
  let mixed = next
  mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1)
  mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61)
  return { value: ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32, next }
}

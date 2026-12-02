/**
 * Small, dependency-free noise helpers used by the painted textures and by the
 * film/fog effects. Everything runs on the CPU; the scene itself is plain
 * Canvas 2D, so there is no shader noise and no image asset.
 */

export const clamp = (value: number, min: number, max: number) =>
  value < min ? min : value > max ? max : value

export const clamp01 = (value: number) => clamp(value, 0, 1)

export const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

const hash = (x: number, y: number, seed: number): number => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1447)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

const fade = (t: number) => t * t * (3 - 2 * t)

/** Smooth value noise in [0, 1]. */
export function noise2(x: number, y: number, seed = 0): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = fade(x - xi)
  const fy = fade(y - yi)

  const a = hash(xi, yi, seed)
  const b = hash(xi + 1, yi, seed)
  const c = hash(xi, yi + 1, seed)
  const d = hash(xi + 1, yi + 1, seed)

  const top = a + (b - a) * fx
  const bottom = c + (d - c) * fx
  return top + (bottom - top) * fy
}

/** Fractal sum of value noise in [0, 1]. */
export function fbm2(x: number, y: number, octaves = 4, seed = 0): number {
  let value = 0
  let amplitude = 0.5
  let frequency = 1
  let total = 0

  for (let octave = 0; octave < octaves; octave += 1) {
    value += amplitude * noise2(x * frequency, y * frequency, seed + octave * 97)
    total += amplitude
    frequency *= 2.03
    amplitude *= 0.5
  }

  return total > 0 ? value / total : 0
}



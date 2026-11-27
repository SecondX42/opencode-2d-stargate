import type { StargateConfig } from "../../config"
import { clamp01 } from "./noise"

/**
 * Every piece of artwork is painted on a plain 2D canvas at startup: soft beam
 * strips, energy filaments, cloud puffs and sparks. No image files ship with the
 * plugin, no texture is fetched at runtime and nothing depends on WebGL.
 */

export type BeamArt = {
  /** Wide, soft halo around the beam. */
  shell: HTMLCanvasElement
  /** Narrow, hot center line. */
  core: HTMLCanvasElement
}

export type StargateTextures = {
  glow: HTMLCanvasElement
  mote: HTMLCanvasElement
  /** Soft cloud puff for the low fog puffs. */
  cloud: HTMLCanvasElement
  launch: BeamArt
  fire: BeamArt
  /** A solid-colour copy of a white alpha texture, cached per color. */
  tint(source: HTMLCanvasElement, color: string): HTMLCanvasElement
  /** Drops the tint cache; the next draw paints fresh copies. */
  clearTints(): void
  dispose(): void
}

function paint(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")
  if (ctx) draw(ctx)
  return canvas
}

/**
 * One vertical strip of a beam: the brightest in the middle of its width, soft
 * towards the edges, and fading along the tail. The strip stays white so it can
 * be tinted by the beam colour without repainting.
 */
export function beamTexture(options: {
  headAt: "top" | "bottom"
  /** Higher values pinch the strip into a thinner line. */
  softness?: number
  /** How fast the trail dims towards the tail. */
  falloff?: number
  /** Alpha left at the very end of the tail. */
  tail?: number
  /** Narrow the strip towards the tail: 0 is a straight bar, 1 a needle. */
  taper?: number
  width?: number
  height?: number
}): HTMLCanvasElement {
  const width = options.width ?? 64
  const height = options.height ?? 256
  const softness = options.softness ?? 1.8
  const falloff = options.falloff ?? 1
  const tail = options.tail ?? 0.22
  const taper = options.taper ?? 0
  const headTop = options.headAt === "top"

  return paint(width, height, (ctx) => {
    const image = ctx.createImageData(width, height)

    for (let y = 0; y < height; y += 1) {
      // `up` runs from the bottom of the image (0) to the top (1).
      const up = 1 - y / (height - 1)
      const toward = headTop ? up : 1 - up
      const along = tail + (1 - tail) * Math.pow(toward, falloff)
      const spread = 1 - taper + taper * Math.pow(toward, 1.1)

      for (let x = 0; x < width; x += 1) {
        const across = Math.pow(
          Math.max(0, 1 - Math.abs((x / (width - 1)) * 2 - 1) / spread),
          softness,
        )
        const index = (y * width + x) * 4

        image.data[index] = 255
        image.data[index + 1] = 255
        image.data[index + 2] = 255
        image.data[index + 3] = Math.round(clamp01(across * along) * 255)
      }
    }

    ctx.putImageData(image, 0, 0)
  })
}

/** A soft radial falloff, used for beam heads, the core and the impact flare. */
export function glowTexture(size = 128): HTMLCanvasElement {
  return paint(size, size, (ctx) => {
    const radius = size / 2
    const gradient = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius)
    gradient.addColorStop(0, "rgba(255,255,255,1)")
    gradient.addColorStop(0.22, "rgba(214,246,255,0.8)")
    gradient.addColorStop(0.55, "rgba(140,220,255,0.22)")
    gradient.addColorStop(1, "rgba(120,200,255,0)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  })
}

/** A neutral white spark, tinted per emission by the particle colors. */
export function moteTexture(size = 64): HTMLCanvasElement {
  return paint(size, size, (ctx) => {
    const radius = size / 2
    const gradient = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius)
    gradient.addColorStop(0, "rgba(255,255,255,1)")
    gradient.addColorStop(0.35, "rgba(255,255,255,0.7)")
    gradient.addColorStop(0.72, "rgba(255,255,255,0.16)")
    gradient.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  })
}

/**
 * A soft, irregular cloud puff used for the low fog. A handful of overlapping
 * radial lobes give it a lumpy silhouette, then a circular mask feathers the
 * edges so puffs blend into each other without visible borders. White with
 * alpha only; the draw call supplies the tint.
 */
export function cloudTexture(size = 256): HTMLCanvasElement {
  const half = size / 2
  let seed = 0x51f3a7

  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  return paint(size, size, (ctx) => {
    ctx.clearRect(0, 0, size, size)

    for (let index = 0; index < 9; index += 1) {
      const angle = random() * Math.PI * 2
      const distance = random() * size * 0.18
      const x = half + Math.cos(angle) * distance
      const y = half + Math.sin(angle) * distance
      const radius = size * (0.18 + random() * 0.2)
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
      gradient.addColorStop(0, "rgba(255,255,255,0.34)")
      gradient.addColorStop(0.55, "rgba(255,255,255,0.14)")
      gradient.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, size, size)
    }

    // Feather the silhouette so the square never shows through.
    ctx.globalCompositeOperation = "destination-in"
    const mask = ctx.createRadialGradient(half, half, 0, half, half, half)
    mask.addColorStop(0, "rgba(255,255,255,1)")
    mask.addColorStop(0.55, "rgba(255,255,255,0.9)")
    mask.addColorStop(0.82, "rgba(255,255,255,0.35)")
    mask.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = mask
    ctx.fillRect(0, 0, size, size)
    ctx.globalCompositeOperation = "source-over"
  })
}

/** Builds every painted texture the scene needs, once per panel. */
export function createTextures(config: StargateConfig): StargateTextures {
  const glow = glowTexture(128)
  const mote = moteTexture()
  const cloud = cloudTexture()

  const launch: BeamArt = {
    shell: beamTexture({
      headAt: "top",
      softness: 1.8,
      falloff: config.launch.falloff,
      tail: 0.05,
      taper: 0.6,
    }),
    core: beamTexture({
      headAt: "top",
      softness: 3.2,
      falloff: config.launch.falloff * 0.6,
      tail: 0.12,
      taper: 0.75,
    }),
  }

  // The fire strike is a coherent ray from far above: almost no taper, a long
  // body and a tail that dissolves to nothing, so the shaft has no visible end.
  const fire: BeamArt = {
    shell: beamTexture({
      headAt: "bottom",
      softness: 1.9,
      falloff: config.beam.falloff,
      tail: 0.03,
      taper: 0.15,
    }),
    core: beamTexture({
      headAt: "bottom",
      softness: 3.6,
      falloff: config.beam.falloff * 0.6,
      tail: 0.04,
      taper: 0.2,
    }),
  }

  const sourceIds = new WeakMap<HTMLCanvasElement, number>()
  const tints = new Map<string, HTMLCanvasElement>()
  let nextSourceId = 0

  const tint = (source: HTMLCanvasElement, color: string): HTMLCanvasElement => {
    let id = sourceIds.get(source)
    if (id === undefined) {
      id = nextSourceId
      nextSourceId += 1
      sourceIds.set(source, id)
    }

    const key = `${id}:${color}`
    const cached = tints.get(key)
    if (cached) return cached

    // A colour swatch is dragged continuously; keep the cache bounded instead
    // of allocating one full-size canvas per intermediate value.
    if (tints.size > 64) {
      const oldest = tints.keys().next().value
      if (oldest !== undefined) tints.delete(oldest)
    }

    const canvas = document.createElement("canvas")
    canvas.width = source.width
    canvas.height = source.height
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.drawImage(source, 0, 0)
      ctx.globalCompositeOperation = "source-in"
      ctx.fillStyle = color
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    tints.set(key, canvas)
    return canvas
  }

  const clearTints = () => {
    tints.clear()
  }

  return {
    glow,
    mote,
    cloud,
    launch,
    fire,
    tint,
    clearTints,
    dispose() {
      clearTints()
      for (const canvas of [glow, mote, cloud, launch.shell, launch.core, fire.shell, fire.core]) {
        canvas.width = 0
        canvas.height = 0
      }
    },
  }
}

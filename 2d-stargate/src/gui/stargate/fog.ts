import type { StargateConfig } from "../../config"
import { clamp, clamp01, fbm2, smoothstep } from "./noise"
import type { StargateTextures } from "./textures"
import {
  heightToScreen,
  discToScreen,
  type FogField,
  type Viewport,
} from "./types"

export type { FogEvents } from "./types"

type FogOptions = StargateConfig["fog"]
type FilmOptions = StargateConfig["film"]

/**
 * Mist lying inside the flat portal. A small CPU fluid simulation (density plus
 * a velocity field) is driven by the beams: charging strikes stir the existing
 * mist toward the target, break-throughs shove it outward into a ring and leave
 * a ragged hole. The haze is drawn as a few offset sheets plus soft billboard
 * puffs that ride the same currents, so it reads as a bank of mist on the disc.
 */

/** How many overlapping beams the field can animate at once. */
const SOURCES = 6

/** Spread of the fog layer, in world units; the disc is centered on the field. */
const SIZE = 10

/** Seconds a spot keeps its hold if the beam stops refreshing it. */
const GRIP = 0.12

/** The fluid grid is intentionally small: density is smooth, detail is FBM. */
const GRID = 128
const CELL = SIZE / GRID

/** Resting density of the field and how high gathered mist may pile up. */
const REST = 0.5
const DENSITY_MAX = 1.6

/** Seconds the break-through blast keeps shoving the mist aside. */
const BLAST = 0.34

/** Seconds the cleared spot takes to open after the hit. */
const OPEN = 0.14

/** Overall brightness of the packed mist; tuned for a dark background. */
const FOG_GAIN = 0.55

type Slot = {
  x: number
  z: number
  /** Suction toward the point while the beam charges, 0..1. */
  suction: number
  /** Current size of the cleared spot, 0..1 of `radius * tear`. */
  radius: number
  /** How hard the spot is cleared. */
  strength: number
  /** One-shot outward push applied by the next simulation step. */
  burst: number
  /** Seconds left of the outward blast; the mist flows aside over this time. */
  blast: number
  /** How far the cleared spot has opened, 0..1. */
  open: number
  /** Seconds left before the spot is allowed to close. */
  grip: number
  /** Heal progress, 0 at the break-through, 1 when the hole is gone. */
  heal: number
  touched: boolean
  used: number
  active: boolean
}

type Puff = {
  x: number
  z: number
  baseY: number
  size: number
  opacity: number
  phase: number
  angle: number
  /** Current faded opacity, computed in update(). */
  alpha: number
}

type Rgb = { r: number; g: number; b: number }

const TAU = Math.PI * 2
const WHITE: Rgb = { r: 255, g: 255, b: 255 }

const parseColor = (value: string): Rgb => {
  const match = /^#?([0-9a-f]{6})$/i.exec(value.trim())
  if (!match) return WHITE
  const int = parseInt(match[1], 16)
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 }
}

const mix = (from: Rgb, to: Rgb, amount: number): Rgb => ({
  r: Math.round(from.r + (to.r - from.r) * amount),
  g: Math.round(from.g + (to.g - from.g) * amount),
  b: Math.round(from.b + (to.b - from.b) * amount),
})

const css = (color: Rgb): string => `rgb(${color.r},${color.g},${color.b})`

/**
 * The same organic outline the membrane uses for its tears, so the fog hole
 * always lines up with the hole in the film.
 */
const raggedPath = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  x: number,
  z: number,
): void => {
  const points = 30
  ctx.beginPath()
  for (let index = 0; index < points; index += 1) {
    const angle = (index / points) * TAU
    const grain = fbm2(
      Math.cos(angle) * 2.3 + x * 4.7,
      Math.sin(angle) * 2.3 + z * 4.7,
      3,
      19,
    )
    const ragged = 1 + (grain - 0.5) * 0.46
    const px = cx + Math.cos(angle) * rx * ragged
    const py = cy + Math.sin(angle) * ry * ragged
    if (index === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

/**
 * A smoothed random field in [-1, 1]. Charging strikes use it to pull the mist
 * unevenly: without it every wisp converges on the target at the same speed and
 * the fog contracts into a clean, artificial point.
 */
const createTurbulence = (): Float32Array => {
  let src = new Float32Array(GRID * GRID)
  for (let index = 0; index < src.length; index += 1) src[index] = Math.random() * 2 - 1
  let dst = new Float32Array(GRID * GRID)

  for (let pass = 0; pass < 3; pass += 1) {
    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        let sum = 0
        let count = 0
        for (let oy = -2; oy <= 2; oy += 1) {
          const sy = Math.min(GRID - 1, Math.max(0, y + oy))
          for (let ox = -2; ox <= 2; ox += 1) {
            const sx = Math.min(GRID - 1, Math.max(0, x + ox))
            sum += src[sy * GRID + sx]
            count += 1
          }
        }
        dst[y * GRID + x] = sum / count
      }
    }
    const swap = src
    src = dst
    dst = swap
  }

  let peak = 0
  for (const value of src) peak = Math.max(peak, Math.abs(value))
  const scale = peak > 0 ? 1 / peak : 0
  for (let index = 0; index < src.length; index += 1) src[index] *= scale
  return src
}

export function createFog(
  options: FogOptions,
  film: FilmOptions,
  textures: StargateTextures,
): FogField {
  const slots: Slot[] = Array.from({ length: SOURCES }, () => ({
    x: 0,
    z: 0,
    suction: 0,
    radius: 0,
    strength: 0,
    burst: 0,
    blast: 0,
    open: 0,
    grip: 0,
    heal: 0,
    touched: false,
    used: 0,
    active: false,
  }))

  // Fluid state. All positions and velocities are in world units; the grid
  // only discretizes them (x right, y is world +z, so image y matches the
  // disc's screen vertical axis).
  const density = new Float32Array(GRID * GRID).fill(REST)
  const next = new Float32Array(GRID * GRID)
  const velX = new Float32Array(GRID * GRID)
  const velY = new Float32Array(GRID * GRID)

  // Several static fields break the axial symmetry of the gather: one widens
  // the calm core in patches, another varies how hard each patch is drawn in,
  // and a third roughens the billboard masks and hole rims.
  const turbA = createTurbulence()
  const turbB = createTurbulence()
  const turbC = createTurbulence()

  const slot = (x: number, z: number): Slot => {
    let nearest = slots[0]
    let nearestDistance = Infinity
    for (const candidate of slots) {
      const distance = Math.hypot(candidate.x - x, candidate.z - z)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearest = candidate
      }
    }

    if (nearestDistance < 0.45) return nearest

    const free = slots.find((candidate) => !candidate.active)
    if (free) return free

    return slots.reduce(
      (oldest, candidate) => (candidate.used < oldest.used ? candidate : oldest),
      slots[0],
    )
  }

  const closest = (x: number, z: number): Slot | null => {
    let nearest: Slot | null = null
    let nearestDistance = Infinity
    for (const candidate of slots) {
      const distance = Math.hypot(candidate.x - x, candidate.z - z)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearest = candidate
      }
    }
    return nearestDistance < 0.6 ? nearest : null
  }

  /** Bilinear lookup in a grid array; continuous coordinates, clamped edges. */
  const sample = (grid: Float32Array, gx: number, gy: number): number => {
    const x = clamp(gx, 0, GRID - 1)
    const y = clamp(gy, 0, GRID - 1)
    const x0 = Math.floor(x)
    const y0 = Math.floor(y)
    const x1 = x0 < GRID - 1 ? x0 + 1 : x0
    const y1 = y0 < GRID - 1 ? y0 + 1 : y0
    const fx = x - x0
    const fy = y - y0
    const a = grid[y0 * GRID + x0]
    const b = grid[y0 * GRID + x1]
    const c = grid[y1 * GRID + x0]
    const d = grid[y1 * GRID + x1]
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy
  }

  /** Grid coordinate of a world point; integer values are cell centres. */
  const cellX = (x: number): number => (x + SIZE / 2) / CELL - 0.5
  const cellY = (z: number): number => (z + SIZE / 2) / CELL - 0.5

  /**
   * The same holed mask the sheets use, evaluated on the CPU so billboards
   * caught inside a hole disappear with the mist instead of hovering over it.
   */
  const holeCover = (x: number, z: number): number => {
    let cover = 1
    for (const source of slots) {
      if (source.strength <= 0.001 || source.radius <= 0.001) continue
      const dx = x - source.x
      const dz = z - source.z
      const distance = Math.hypot(dx, dz)
      const angle = Math.atan2(dz, dx)
      const grain = sample(turbC, cellX(x), cellY(z))
      const edge =
        film.tear * source.radius * source.strength * source.open *
        (1 + 0.12 * Math.sin(angle * 5 + time * 0.8) + 0.45 * grain)
      const t = clamp01((distance - edge * 0.9) / Math.max(0.0001, edge * 0.25))
      const mask = t * t * (3 - 2 * t)
      const fade = clamp01(edge / 0.18)
      const smoothFade = fade * fade * (3 - 2 * fade)
      cover *= 1 - (1 - mask) * smoothFade
    }
    return cover
  }

  /** Adds a radial force to the grid around a point. */
  const injectGather = (source: Slot, delta: number): void => {
    const gx = cellX(source.x + wobbleX)
    const gy = cellY(source.z + wobbleZ)
    const reach = 2.1 / CELL
    // `thicken` is how strongly a charge draws the existing mist in: in the old
    // shader it scaled the texture pull, here it scales the vortex itself.
    const thicken = 0.4 + clamp(options.thicken, 0, 3) * 0.6
    const spin = source.suction * options.gather * 5 * delta * thicken
    const pull = source.suction * options.gather * 2.4 * delta * thicken

    const x0 = Math.max(0, Math.ceil(gx - reach))
    const x1 = Math.min(GRID - 1, Math.floor(gx + reach))
    const y0 = Math.max(0, Math.ceil(gy - reach))
    const y1 = Math.min(GRID - 1, Math.floor(gy + reach))

    for (let y = y0; y <= y1; y += 1) {
      const dy = y - gy
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - gx
        const distance = Math.hypot(dx, dy)
        if (distance > reach || distance < 0.0001) continue

        // The force fades out in a soft, irregular core around the point
        // instead of squeezing the mist into it. The mist drifts in in loose,
        // unequal masses rather than contracting into a perfect point.
        const index = y * GRID + x
        const grain = turbA[index]
        const swirlGrain = turbB[index]
        const rad = distance * CELL
        const core = Math.max(0.16, 0.6 * (1 + 0.55 * grain))
        const near = Math.min(1, rad / core)
        const soft = near * near * (3 - 2 * near)
        const fall = (1 - distance / reach) ** 2 * soft
        const gust = 0.65 + 0.7 * (0.5 + 0.5 * grain)
        const coil = 0.75 + 0.6 * (0.5 + 0.5 * swirlGrain)
        const nx = dx / distance
        const ny = dy / distance

        velX[index] += (-ny * spin * coil - nx * pull * gust) * fall
        velY[index] += (nx * spin * coil - ny * pull * gust) * fall
      }
    }
  }

  /**
   * Break-through blast, spread over a few frames: the mist around the point is
   * shoved aside and its core flows out into a ring, so the fog visibly clears
   * instead of blinking out.
   */
  const disperse = (source: Slot, dt: number): void => {
    const progress = 1 - source.blast / BLAST
    const power = source.burst * Math.pow(1 - progress, 0.7)
    if (power <= 0.002) return

    const gx = cellX(source.x)
    const gy = cellY(source.z)
    // The hole matches the membrane tear; displaced mist is carried just
    // outside that hole, where it piles up into a visible ring. A light context
    // beam only stirs the mist around its own small spot.
    const spread = Math.pow(clamp(source.strength, 0.16, 1), 0.7)
    const core = Math.max(0.32, film.tear * 0.95) * spread
    const front = core + Math.max(0.2, film.tear * 0.9) * spread
    const band = Math.max(0.2, film.tear * 0.7) * spread
    const reach = (front + band) / CELL
    const inner = front - band
    const outer = front + band
    const push = 26 * power * dt
    const take = Math.min(1, (dt / BLAST) * 2.4)

    const x0 = Math.max(0, Math.ceil(gx - reach))
    const x1 = Math.min(GRID - 1, Math.floor(gx + reach))
    const y0 = Math.max(0, Math.ceil(gy - reach))
    const y1 = Math.min(GRID - 1, Math.floor(gy + reach))

    // Push outward and let the core drain gradually.
    let displaced = 0
    for (let y = y0; y <= y1; y += 1) {
      const dy = y - gy
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - gx
        const distance = Math.hypot(dx, dy)
        if (distance > reach) continue

        const fall = (1 - distance / reach) ** 2
        const index = y * GRID + x
        if (distance > 0.0001) {
          velX[index] += (dx / distance) * push * fall
          velY[index] += (dy / distance) * push * fall
        }

        if (distance * CELL <= core) {
          const amount = density[index] * take
          density[index] -= amount
          displaced += amount
        }
      }
    }

    if (displaced <= 0) return

    // Drop that same mist into a ring around the hole: it was pushed away from
    // the center, not wiped out.
    let weight = 0
    for (let y = y0; y <= y1; y += 1) {
      const dy = y - gy
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - gx
        const distance = Math.hypot(dx, dy) * CELL
        if (distance < inner || distance > outer) continue
        weight += 1 - Math.abs(distance - front) / band
      }
    }
    if (weight <= 0) return

    const share = (displaced / weight) * 2
    for (let y = y0; y <= y1; y += 1) {
      const dy = y - gy
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - gx
        const distance = Math.hypot(dx, dy) * CELL
        if (distance < inner || distance > outer) continue
        const weightAt = 1 - Math.abs(distance - front) / band
        const index = y * GRID + x
        density[index] = Math.min(DENSITY_MAX, density[index] + share * weightAt)
      }
    }
  }

  /** Semi-Lagrangian advection of density, then damping and relaxation. */
  const stepSim = (delta: number): void => {
    const dt = Math.min(delta, 1 / 20)
    const damp = Math.exp(-dt * options.damp)
    const relax = Math.exp(-dt * options.relax)
    const stride = dt / CELL

    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        const index = y * GRID + x
        const sourceX = x - velX[index] * stride
        const sourceY = y - velY[index] * stride
        const moved = sample(density, sourceX, sourceY)
        next[index] = REST + (moved - REST) * relax
        velX[index] *= damp
        velY[index] *= damp
      }
    }

    density.set(next)
  }

  // Static fog artwork: a lumpy mist mask and the fade that keeps the bank
  // inside the membrane's rim.
  const mistMask = new Float32Array(GRID * GRID)
  const edgeMask = new Float32Array(GRID * GRID)
  let mistScale = Number.NaN

  for (let y = 0; y < GRID; y += 1) {
    for (let x = 0; x < GRID; x += 1) {
      const wx = (x + 0.5) * CELL - SIZE / 2
      const wz = (y + 0.5) * CELL - SIZE / 2
      edgeMask[y * GRID + x] = smoothstep(4.4, 2.4, Math.hypot(wx, wz))
    }
  }

  const rebuildMist = (): void => {
    const scale = clamp(options.scale, 0.2, 8)
    mistScale = options.scale

    for (let y = 0; y < GRID; y += 1) {
      for (let x = 0; x < GRID; x += 1) {
        const wx = (x + 0.5) * CELL - SIZE / 2
        const wz = (y + 0.5) * CELL - SIZE / 2
        const qx = wx * scale
        const qz = wz * scale

        // Two scales of warped noise: soft banks with smaller clumps inside,
        // leaving open patches instead of a uniform gray blanket.
        const warp = fbm2(qx * 0.42 + 4.7, qz * 0.42 - 2.3, 3, 5)
        const body = fbm2(qx + warp * 1.15 + 7.1, qz + warp * 0.9 - 3.8, 4, 17)
        const clumps = fbm2(qx * 1.9 - warp * 0.7 - 5.2, qz * 1.9 + 1.9, 3, 31)
        const fine = fbm2(qx * 4.1 + 2.6, qz * 4.1 - 6.4, 2, 43)
        const banks = fbm2(qx * 0.3 - 3.2, qz * 0.3 + 8.5, 3, 59)

        const mist = body * 0.62 + clumps * 0.26 + fine * 0.12
        const lumps =
          smoothstep(0.24, 0.7, mist) * smoothstep(0.12, 0.62, banks + 0.24)
        mistMask[y * GRID + x] = 0.28 + 0.72 * lumps
      }
    }
  }

  rebuildMist()

  // Fog artwork is built at grid size, then stretched over the disc.
  const fogCanvas = document.createElement("canvas")
  fogCanvas.width = GRID
  fogCanvas.height = GRID
  const fogCtx = fogCanvas.getContext("2d")
  const image = fogCtx?.createImageData(GRID, GRID) ?? new ImageData(GRID, GRID)
  let pixelsDirty = true

  let layer: HTMLCanvasElement | null = null
  let layerCtx: CanvasRenderingContext2D | null = null
  let layerWidth = 0
  let layerHeight = 0

  const ensureLayer = (view: Viewport): CanvasRenderingContext2D | null => {
    if (!layer) {
      layer = document.createElement("canvas")
      layerCtx = layer.getContext("2d")
    }

    const width = Math.max(1, Math.round(view.width))
    const height = Math.max(1, Math.round(view.height))
    if (width !== layerWidth || height !== layerHeight) {
      layer.width = width
      layer.height = height
      layerWidth = width
      layerHeight = height
    }

    return layerCtx
  }

  /** Packs density and the live tint into the ImageData for this frame. */
  const pack = (): void => {
    const color = parseColor(options.color)
    const strength = Math.max(0, options.density) * clamp01(options.opacity) * FOG_GAIN
    const data = image.data

    for (let index = 0; index < GRID * GRID; index += 1) {
      const alpha = clamp01(
        strength * density[index] * mistMask[index] * edgeMask[index],
      )
      const offset = index * 4
      data[offset] = color.r
      data[offset + 1] = color.g
      data[offset + 2] = color.b
      data[offset + 3] = Math.round(alpha * 255)
    }

    pixelsDirty = true
  }

  let time = 0
  let wobbleX = 0
  let wobbleZ = 0
  let clock = 0

  const puffs: Puff[] = []

  const spawnPuffs = (): void => {
    const count = clamp(Math.round(options.puffs), 0, 80)
    puffs.length = 0

    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * TAU
      const radius = Math.sqrt(Math.random()) * 3
      puffs.push({
        x: Math.cos(angle) * radius,
        z: Math.sin(angle) * radius,
        baseY: 0.04 + Math.random() * 0.3,
        size: 1.2 + Math.random() * 1.7,
        opacity: 0.08 + Math.random() * 0.13,
        phase: Math.random() * TAU,
        angle: Math.random() * TAU,
        alpha: 0,
      })
    }
  }

  spawnPuffs()

  let puffColor = mix(parseColor(options.color), WHITE, 0.42)

  const updatePuffs = (delta: number): void => {
    const dt = Math.min(delta, 1 / 20)

    for (const puff of puffs) {
      const gx = cellX(puff.x)
      const gy = cellY(puff.z)
      const dens = sample(density, gx, gy)
      const vx = sample(velX, gx, gy)
      const vy = sample(velY, gx, gy)

      // Grid y points to +z, so a positive vy drifts toward larger z.
      puff.x += (vx * 0.55 + Math.cos(puff.angle) * 0.05) * dt
      puff.z += (vy * 0.55 + Math.sin(puff.angle) * 0.05) * dt

      const distance = Math.hypot(puff.x, puff.z)
      if (distance > 3.15) {
        puff.x = (puff.x / distance) * 3.15
        puff.z = (puff.z / distance) * 3.15
      }

      const thickness = clamp(dens / REST, 0.3, 2.1)
      const fade = 1 - clamp01((distance - 2.2) / 0.95)
      const breathe = 0.82 + 0.18 * Math.sin(time * 0.23 + puff.phase)
      // Keep the puffs inside the circular portal, even when `film.spread` is
      // tuned down live. The opacity slider controls the whole mist.
      const span = Math.max(0.2, film.spread)
      const portal = 1 - smoothstep(span * 0.82, span * 1.02, distance)
      puff.alpha =
        clamp(
          puff.opacity * thickness * fade * breathe * portal * holeCover(puff.x, puff.z),
          0,
          0.7,
        ) * clamp01(options.opacity)
    }
  }

  // Seed the puff opacities so the first frame is not empty.
  updatePuffs(0)
  pack()

  const punchHoles = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    for (const source of slots) {
      if (source.strength <= 0.001 || source.radius <= 0.001 || source.open <= 0.001) {
        continue
      }

      const radius = film.tear * source.radius * source.strength * source.open
      if (radius <= 0.001) continue

      const center = discToScreen(view, source.x, source.z)
      const rx = Math.max(0.5, radius * view.unit)
      const ry = Math.max(0.5, rx * Math.max(0.02, view.squash))

      ctx.save()
      ctx.globalCompositeOperation = "destination-out"
      ctx.fillStyle = "#000000"
      raggedPath(ctx, center.x, center.y, rx, ry, source.x, source.z)
      ctx.fill()
      ctx.restore()
    }
  }

  const drawPuffs = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    if (puffs.length === 0) return

    const cloud = textures.tint(textures.cloud, css(puffColor))

    ctx.save()
    ctx.globalCompositeOperation = "source-over"

    for (const puff of puffs) {
      if (puff.alpha <= 0.004) continue

      const screen = discToScreen(view, puff.x, puff.z)
      const width = puff.size * view.unit
      const height = width * 0.58
      if (width < 1) continue

      const lift = heightToScreen(
        view,
        puff.baseY + Math.sin(time * 0.18 + puff.phase) * 0.07,
      )
      const left = screen.x - width / 2
      const top = screen.y + lift - height / 2

      // Skip the puffs that are entirely off screen; the disc can be zoomed
      // far enough that a few of them sit well outside the frame.
      if (
        left > view.width ||
        left + width < 0 ||
        top > view.height ||
        top + height < 0
      ) {
        continue
      }

      ctx.globalAlpha = puff.alpha
      ctx.drawImage(cloud, left, top, width, height)
    }

    ctx.restore()
  }

  return {
    apply() {
      puffColor = mix(parseColor(options.color), WHITE, 0.42)
      if (options.scale !== mistScale) rebuildMist()
      if (Math.round(options.puffs) !== puffs.length) {
        spawnPuffs()
        updatePuffs(0)
      }
      pack()
    },
    gather(x, z, amount) {
      if (amount <= 0.001) return
      const source = slot(x, z)
      source.x = x
      source.z = z
      source.used = ++clock
      source.active = true
      source.suction = Math.max(source.suction, Math.min(1, amount))
      source.touched = true
    },
    strike(x, z, strength) {
      if (strength <= 0.001) return
      const source = slot(x, z)
      const power = Math.min(1, strength)
      // A dead slot may still carry the impulse of an earlier strike; a new hit
      // starts from its own force, not from that leftover.
      const fresh = source.strength <= 0.001 && source.blast <= 0
      source.x = x
      source.z = z
      source.used = ++clock
      source.active = true
      source.suction = 0
      source.strength = fresh ? power : Math.max(source.strength, power)
      source.burst = fresh ? power : Math.max(source.burst, power)
      source.blast = BLAST
      source.open = 0
      source.radius = 1
      source.grip = GRIP
    },
    hold(x, z) {
      const source = closest(x, z)
      if (!source || source.strength <= 0.001) return
      source.x = x
      source.z = z
      source.used = ++clock
      source.grip = GRIP
      source.touched = true
    },
    release(x, z, strength = 1) {
      const source = closest(x, z)
      if (!source) return
      // Break-through: the beam lets go with a fresh blast. The hole opens to
      // exactly the membrane's tear radius and then heals on its own.
      const power = Math.min(1, Math.max(0, strength))
      source.grip = 0
      source.heal = 0
      source.radius = 1
      source.strength = Math.max(source.strength, power)
      source.burst = Math.max(source.burst, power)
      source.blast = BLAST
      source.used = ++clock
      source.active = true
    },
    update(delta) {
      time += delta
      wobbleX = Math.sin(time * 0.53) * 0.11 + Math.sin(time * 0.19 + 1.3) * 0.06
      wobbleZ = Math.cos(time * 0.47 + 0.7) * 0.11 + Math.cos(time * 0.23 + 2.1) * 0.06

      for (const source of slots) {
        // Suction only lives while the beam keeps charging.
        if (source.suction > 0) {
          if (source.touched) {
            source.touched = false
          } else {
            source.suction *= Math.exp(-delta * 3.5)
            if (source.suction < 0.002) source.suction = 0
          }
          if (source.suction > 0) injectGather(source, Math.min(delta, 1 / 20))
        }

        if (source.blast > 0) {
          const step = Math.min(delta, 1 / 20)
          disperse(source, step)
          source.blast = Math.max(0, source.blast - step)
        }

        if (source.strength > 0) {
          source.grip = Math.max(0, source.grip - delta)
          source.open = Math.min(1, source.open + delta / OPEN)

          if (source.grip > 0) {
            // Still grinding: the spot pulls in to a residual size and waits.
            source.heal = 0
            source.radius += (options.hold - source.radius) * (1 - Math.exp(-delta * 12))
          } else {
            // Heal right away, without a pause: a smooth, slow curve that runs
            // longer than the membrane's tear, so the fog lags behind it.
            source.heal = Math.min(1, source.heal + delta / options.life)
            source.radius = Math.pow(1 - source.heal, 1.25)
            if (source.heal >= 1) {
              source.radius = 0
              source.strength = 0
              source.active = false
            }
          }
        }
      }

      stepSim(delta)
      pack()
      updatePuffs(delta)
    },
    draw(ctx, view) {
      if (view.width < 1 || view.height < 1) return
      const opacity = clamp01(options.opacity)
      if (opacity <= 0.001) return

      const screen = ensureLayer(view)
      if (!screen || !fogCtx) return

      screen.clearRect(0, 0, screen.canvas.width, screen.canvas.height)

      if (pixelsDirty) {
        fogCtx.putImageData(image, 0, 0)
        pixelsDirty = false
      }

      const layers = clamp(Math.round(options.layers), 1, 4)
      screen.save()
      screen.globalCompositeOperation = "source-over"
      screen.translate(view.cx, view.cy)
      screen.scale(view.unit, view.unit * Math.max(0.02, view.squash))
      screen.rotate(view.yaw)

      for (let index = 0; index < layers; index += 1) {
        const spread = layers === 1 ? 0 : index / (layers - 1)
        // Sheets sit at slightly different heights, which gives the bank
        // parallax when the view turns and a little vertical thickness.
        const offsetZ = (spread - 0.5) * options.thickness * 0.9
        const sway = Math.sin(time * 0.07 + index * 1.7) * 0.04
        // The bottom sheet carries most of the haze; higher ones are thinner.
        screen.globalAlpha = clamp01(0.55 - spread * 0.25)
        screen.drawImage(fogCanvas, -SIZE / 2, -SIZE / 2 + offsetZ + sway, SIZE, SIZE)
      }

      screen.restore()

      // The same ragged holes the membrane tears, cut out after the sheets so
      // the dark background and the stars show through the fog as well.
      punchHoles(screen, view)

      // The mist belongs to the portal: fade it out at the same isometric rim
      // as the membrane, so a smaller `film.spread` never leaks fog outside.
      const portalRadius = Math.max(1, film.spread * view.unit)
      screen.save()
      screen.globalCompositeOperation = "destination-in"
      screen.translate(view.cx, view.cy)
      screen.scale(1, Math.max(0.02, view.squash))
      const portalMask = screen.createRadialGradient(0, 0, 0, 0, 0, portalRadius)
      portalMask.addColorStop(0, "rgba(255,255,255,1)")
      portalMask.addColorStop(0.88, "rgba(255,255,255,1)")
      portalMask.addColorStop(1, "rgba(255,255,255,0)")
      screen.fillStyle = portalMask
      screen.fillRect(
        -screen.canvas.width,
        -screen.canvas.height,
        screen.canvas.width * 2,
        screen.canvas.height * 2,
      )
      screen.restore()

      ctx.save()
      ctx.globalCompositeOperation = "source-over"
      ctx.globalAlpha = 1
      ctx.drawImage(layer!, 0, 0, view.width, view.height)
      ctx.restore()

      drawPuffs(ctx, view)
    },
    dispose() {
      if (layer) {
        layer.width = 0
        layer.height = 0
      }
      layer = null
      layerCtx = null
      layerWidth = 0
      layerHeight = 0
      fogCanvas.width = 0
      fogCanvas.height = 0
      puffs.length = 0
      slots.length = 0
      density.fill(0)
      next.fill(0)
      velX.fill(0)
      velY.fill(0)
    },
  }
}

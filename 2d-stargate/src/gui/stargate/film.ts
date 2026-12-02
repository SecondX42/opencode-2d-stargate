import type { StargateConfig } from "../../config"
import { clamp01, fbm2, noise2, smoothstep } from "./noise"
import { discToScreen, type FilmField, type Viewport } from "./types"

/**
 * The energy membrane: a wide disc of flowing filaments lying on the disc.
 * It is painted into one offscreen layer in screen space and composited with
 * additive blending, so the dark background and the stars stay visible through
 * the holes it tears open.
 */

type Hit = {
  x: number
  z: number
  /** Immediate shock, decays fast. */
  amount: number
  /** Remembered wound, decays on the slower `field.memory` curve. */
  memory: number
  used: number
}

type Tear = {
  x: number
  z: number
  age: number
  scale: number
  used: number
  active: boolean
  /** Derived in update(), read by draw(). */
  open: number
  heal: number
  radius: number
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

const rgba = (color: Rgb, alpha: number): string =>
  `rgba(${color.r},${color.g},${color.b},${clamp01(alpha)})`

const mix = (from: Rgb, to: Rgb, amount: number): Rgb => ({
  r: Math.round(from.r + (to.r - from.r) * amount),
  g: Math.round(from.g + (to.g - from.g) * amount),
  b: Math.round(from.b + (to.b - from.b) * amount),
})

/**
 * An organic tear outline. The same lattice is used by the fog so both holes
 * line up instead of showing two different ragged edges.
 */
const tearPath = (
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

export function createFilm(config: StargateConfig): FilmField {
  // These sections are mutated in place by the panel, so keeping the object
  // references is enough to read every value live.
  const film = config.film
  const field = config.field
  const beam = config.beam

  // One slot per live beam plus a spare, so the main strike, each subagent and
  // the test pairs never overwrite each other's reaction.
  const MAX_STRIKES = Math.max(1, config.subagent.max + 3)

  const hits: Hit[] = Array.from({ length: MAX_STRIKES }, () => ({
    x: 0,
    z: 0,
    amount: 0,
    memory: 0,
    used: 0,
  }))

  const tears: Tear[] = Array.from({ length: MAX_STRIKES }, () => ({
    x: 0,
    z: 0,
    age: 0,
    scale: 1,
    used: 0,
    active: false,
    open: 0,
    heal: 0,
    radius: 0,
  }))

  let hitClock = 0
  let tearClock = 0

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

  /** Runs `draw` in isometric disc space: one user unit is one world unit. */
  const inDisc = (
    ctx: CanvasRenderingContext2D,
    view: Viewport,
    draw: (disc: CanvasRenderingContext2D) => void,
  ): void => {
    ctx.save()
    ctx.translate(view.cx, view.cy)
    ctx.scale(view.unit, view.unit * Math.max(0.02, view.squash))
    ctx.rotate(view.yaw)
    draw(ctx)
    ctx.restore()
  }

  /** The soft circular disc under the filaments. */
  const drawBase = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const color = parseColor(film.color)
    const opacity = clamp01(film.opacity)
    const radius = Math.max(0.05, film.spread * view.unit)

    ctx.save()
    ctx.translate(view.cx, view.cy)
    ctx.scale(1, Math.max(0.02, view.squash))

    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
    gradient.addColorStop(0, rgba(color, 0.13 * opacity))
    gradient.addColorStop(0.42, rgba(color, 0.085 * opacity))
    gradient.addColorStop(0.74, rgba(color, 0.045 * opacity))
    gradient.addColorStop(1, rgba(color, 0))

    ctx.fillStyle = gradient
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2)
    ctx.restore()
  }

  /**
   * Fades everything outside the disc. The layer is transparent already, but
   * the soft base extends past the rim and must be clipped to it.
   */
  const maskDisc = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const radius = Math.max(0.05, film.spread * view.unit)

    ctx.save()
    ctx.globalCompositeOperation = "destination-in"
    ctx.translate(view.cx, view.cy)
    ctx.scale(1, Math.max(0.02, view.squash))

    const mask = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
    mask.addColorStop(0, "rgba(255,255,255,1)")
    mask.addColorStop(0.55, "rgba(255,255,255,0.96)")
    mask.addColorStop(0.86, "rgba(255,255,255,0.42)")
    mask.addColorStop(1, "rgba(255,255,255,0)")

    ctx.fillStyle = mask
    ctx.fillRect(-view.width * 2, -view.height * 2, view.width * 4, view.height * 4)
    ctx.restore()
  }

  /**
   * A dark lens behind the energy. It keeps the additive filaments legible on
   * any OpenCode theme while the area outside the portal still shows the theme
   * background.
   */
  const drawBackdrop = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const radius = Math.max(0.05, film.spread * view.unit)
    if (radius < 4) return

    ctx.save()
    ctx.translate(view.cx, view.cy)
    ctx.scale(1, Math.max(0.02, view.squash))

    const lens = ctx.createRadialGradient(0, 0, 0, 0, 0, radius)
    lens.addColorStop(0, "rgba(2, 8, 16, 0.9)")
    lens.addColorStop(0.72, "rgba(2, 8, 16, 0.78)")
    lens.addColorStop(0.94, "rgba(2, 8, 16, 0.42)")
    lens.addColorStop(1, "rgba(2, 8, 16, 0)")

    ctx.fillStyle = lens
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, TAU)
    ctx.fill()
    ctx.restore()
  }

  /**
   * The dark side wall under the disc. It is the visible thickness that turns
   * the flat top ellipse into a 2.5D body. It is drawn behind the membrane.
   */
  const drawBody = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const color = parseColor(film.color)
    const opacity = clamp01(film.opacity)
    const radius = Math.max(0.05, film.spread * view.unit)
    if (radius < 4) return

    const ry = radius * Math.max(0.02, view.squash)
    const side = Math.max(4, radius * 0.12)
    const cx = view.cx
    const cy = view.cy

    ctx.save()

    // The visible wall is the band between the lower halves of the top and
    // bottom ellipses. Filling the full offset ellipse would only read as a
    // drop shadow; this band reads as real thickness.
    ctx.beginPath()
    ctx.ellipse(cx, cy, radius, ry, 0, 0, Math.PI, false)
    ctx.lineTo(cx - radius, cy + side)
    ctx.ellipse(cx, cy + side, radius, ry, 0, Math.PI, 0, true)
    ctx.closePath()

    const wall = ctx.createLinearGradient(0, cy, 0, cy + side + ry)
    wall.addColorStop(0, rgba(color, 0.22 * opacity))
    wall.addColorStop(0.45, "rgba(2,12,22,0.86)")
    wall.addColorStop(1, "rgba(0,4,8,0.95)")
    ctx.fillStyle = wall
    ctx.fill()

    ctx.strokeStyle = rgba(mix(color, WHITE, 0.18), 0.24 * opacity)
    ctx.lineWidth = Math.max(1, view.unit * 0.01)
    ctx.beginPath()
    ctx.ellipse(cx, cy + side, radius, ry, 0, 0, Math.PI, false)
    ctx.stroke()

    ctx.restore()
  }

  /**
   * A thin glowing rim marks the top ellipse of the portal. It is static: only
   * the energy inside flows. The side wall below is drawn by `drawBody`.
   */
  const drawRim = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const color = parseColor(film.color)
    const opacity = clamp01(film.opacity)
    const radius = Math.max(0.05, film.spread * view.unit)
    const squash = Math.max(0.02, view.squash)
    if (radius < 4) return

    ctx.save()
    ctx.globalCompositeOperation = "lighter"

    // The halo is a radial gradient in disc space, so it follows the ellipse.
    ctx.save()
    ctx.translate(view.cx, view.cy)
    ctx.scale(1, squash)
    const halo = ctx.createRadialGradient(0, 0, radius * 0.9, 0, 0, radius * 1.08)
    halo.addColorStop(0, rgba(color, 0))
    halo.addColorStop(0.45, rgba(color, 0.16 * opacity))
    halo.addColorStop(0.72, rgba(mix(color, WHITE, 0.35), 0.28 * opacity))
    halo.addColorStop(1, rgba(color, 0))
    ctx.fillStyle = halo
    ctx.beginPath()
    ctx.arc(0, 0, radius * 1.08, 0, TAU)
    ctx.fill()
    ctx.restore()

    ctx.strokeStyle = rgba(mix(color, WHITE, 0.3), 0.32 * opacity)
    ctx.lineWidth = Math.max(1, view.unit * 0.015)
    ctx.beginPath()
    ctx.ellipse(view.cx, view.cy, radius * 0.975, radius * 0.975 * squash, 0, 0, TAU)
    ctx.stroke()

    ctx.strokeStyle = rgba(color, 0.14 * opacity)
    ctx.lineWidth = Math.max(1, view.unit * 0.006)
    ctx.beginPath()
    ctx.ellipse(view.cx, view.cy, radius * 0.92, radius * 0.92 * squash, 0, 0, TAU)
    ctx.stroke()

    // Nine chevron marks around the ellipse make it read as a stargate ring.
    const notches = 9
    ctx.strokeStyle = rgba(mix(color, WHITE, 0.5), 0.3 * opacity)
    ctx.lineWidth = Math.max(1, view.unit * 0.018)
    for (let index = 0; index < notches; index += 1) {
      const angle = (index / notches) * TAU - Math.PI / 2
      const inner = radius * 0.94
      const outer = radius * 1.015
      ctx.beginPath()
      ctx.moveTo(
        view.cx + Math.cos(angle) * inner,
        view.cy + Math.sin(angle) * inner * squash,
      )
      ctx.lineTo(
        view.cx + Math.cos(angle) * outer,
        view.cy + Math.sin(angle) * outer * squash,
      )
      ctx.stroke()
    }

    ctx.restore()
  }

  /** Draws the heat, rings and remembered wound of every live hit. */
  const drawHits = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const opacity = clamp01(film.opacity)
    const warm = parseColor(beam.impactColor)
    const hot = mix(warm, WHITE, 0.55)
    const reach = Math.max(0.2, field.radius)
    const time = view.time

    // A wound dims the pattern under it first; otherwise the added glow simply
    // paints over the same filaments instead of looking like a depression.
    for (const hit of hits) {
      if (hit.memory <= 0.002) continue
      inDisc(ctx, view, (disc) => {
        disc.globalCompositeOperation = "destination-out"
        const gradient = disc.createRadialGradient(
          hit.x,
          hit.z,
          0,
          hit.x,
          hit.z,
          reach * 0.92,
        )
        // `field.wobble` is the 2D depth of the dent: in this flat render it
        // becomes how strongly the wound dims the filaments under the strike.
        const alpha = clamp01((0.08 + field.wobble * 1.4) * hit.memory)
        gradient.addColorStop(0, `rgba(0,0,0,${alpha})`)
        gradient.addColorStop(0.55, `rgba(0,0,0,${alpha * 0.45})`)
        gradient.addColorStop(1, "rgba(0,0,0,0)")
        disc.fillStyle = gradient
        disc.fillRect(hit.x - reach, hit.z - reach, reach * 2, reach * 2)
      })
    }

    for (const hit of hits) {
      if (hit.amount <= 0.002) continue

      const amount = Math.min(1.6, hit.amount)
      inDisc(ctx, view, (disc) => {
        disc.globalCompositeOperation = "lighter"

        // The hot patch breathes with the field's own speed, so a held beam
        // keeps a live, slightly irregular contact point.
        const pulse = 0.68 + 0.32 * Math.sin(time * field.speed + hit.x * 1.7 + hit.z * 2.3)
        const radius = reach * (0.58 + 0.1 * pulse)
        const gradient = disc.createRadialGradient(hit.x, hit.z, 0, hit.x, hit.z, radius)
        gradient.addColorStop(0, rgba(warm, 0.5 * amount * opacity * pulse))
        gradient.addColorStop(0.34, rgba(warm, 0.22 * amount * opacity * pulse))
        gradient.addColorStop(1, rgba(warm, 0))

        disc.fillStyle = gradient
        disc.fillRect(hit.x - radius, hit.z - radius, radius * 2, radius * 2)

        // Two raggedly-timed shock rings spread out and fade.
        disc.lineCap = "round"
        for (let ring = 0; ring < 2; ring += 1) {
          const phase =
            ((time * field.speed * 0.018 + ring * 0.52 + hit.x * 0.11 + hit.z * 0.17) % 1 + 1) %
            1
          const ringRadius = reach * (0.12 + phase * 0.88)
          const fade = (1 - phase) * (1 - phase)
          disc.globalAlpha = clamp01(fade * amount * 0.6)
          disc.strokeStyle = rgba(hot, 0.9)
          disc.lineWidth = 0.012 + 0.012 * (1 - phase)
          disc.beginPath()
          disc.arc(hit.x, hit.z, ringRadius, 0, TAU)
          disc.stroke()
        }
      })
    }

    // The remembered wound: a faint heat and a few swirls that turn slowly,
    // long after the immediate shock has died out.
    for (const hit of hits) {
      if (hit.memory <= 0.002) continue
      const memory = clamp01(hit.memory)

      inDisc(ctx, view, (disc) => {
        disc.globalCompositeOperation = "lighter"

        const radius = reach * 1.12
        const gradient = disc.createRadialGradient(hit.x, hit.z, 0, hit.x, hit.z, radius)
        gradient.addColorStop(0, rgba(warm, 0.09 * memory * opacity))
        gradient.addColorStop(1, rgba(warm, 0))
        disc.fillStyle = gradient
        disc.fillRect(hit.x - radius, hit.z - radius, radius * 2, radius * 2)

        disc.lineCap = "round"
        for (let arc = 0; arc < 3; arc += 1) {
          const seen = noise2(hit.x * 3.1 + arc * 7.3, hit.z * 3.1 - arc * 5.1, 41)
          const start = time * 0.26 * (arc % 2 === 0 ? 1 : -1) + arc * 1.9 + seen * TAU
          const swirlRadius = reach * (0.3 + arc * 0.16)
          disc.globalAlpha = clamp01(0.14 * memory)
          disc.strokeStyle = rgba(hot, 1)
          disc.lineWidth = 0.009 + arc * 0.004
          disc.beginPath()
          disc.arc(hit.x, hit.z, swirlRadius, start, start + 1.35 + seen * 0.7)
          disc.stroke()
        }
      })
    }
  }

  /** Punches the tears open and lights their rims. */
  const drawTears = (ctx: CanvasRenderingContext2D, view: Viewport): void => {
    const opacity = clamp01(film.opacity)
    const rimColor = mix(parseColor(beam.impactColor), WHITE, 0.62)

    for (const tear of tears) {
      if (!tear.active || tear.radius <= 0.001) continue

      const center = discToScreen(view, tear.x, tear.z)
      const rx = Math.max(0.5, tear.radius * view.unit)
      const ry = Math.max(0.5, rx * Math.max(0.02, view.squash))
      const strength = clamp01(tear.open * tear.heal)

      ctx.save()
      ctx.globalCompositeOperation = "destination-out"
      ctx.fillStyle = "#000000"
      tearPath(ctx, center.x, center.y, rx, ry, tear.x, tear.z)
      ctx.fill()

      ctx.globalCompositeOperation = "lighter"
      // A wide, soft halo and a tighter bright edge.
      tearPath(ctx, center.x, center.y, rx * 1.16 + 1, ry * 1.16 + 1, tear.x, tear.z)
      ctx.strokeStyle = rgba(rimColor, 0.16 * strength * opacity)
      ctx.lineWidth = Math.max(2, (rx + ry) * 0.16)
      ctx.stroke()

      tearPath(ctx, center.x, center.y, rx * 1.04 + 0.5, ry * 1.04 + 0.5, tear.x, tear.z)
      ctx.strokeStyle = rgba(rimColor, 0.62 * strength * opacity)
      ctx.lineWidth = Math.max(1, (rx + ry) * 0.045)
      ctx.stroke()
      ctx.restore()
    }
  }

  const stress = (amount: number, x: number, z: number): void => {
    if (amount <= 0.0005) return

    let slot = hits[0]
    let nearest = Infinity
    for (const hit of hits) {
      const distance = Math.hypot(hit.x - x, hit.z - z)
      if (distance < nearest) {
        nearest = distance
        slot = hit
      }
    }

    // A new strike far from every live one takes the slot that has been quiet
    // the longest; only then is its old wound dropped.
    if (nearest > 0.6) {
      slot = hits.reduce((oldest, hit) => (hit.used < oldest.used ? hit : oldest), hits[0])
      slot.amount = 0
      slot.memory = 0
    }

    slot.x = x
    slot.z = z
    slot.used = ++hitClock
    slot.amount = Math.max(slot.amount, amount)
    // A real strike, not a light context crossing, is remembered by the film.
    if (amount >= 0.6) slot.memory = 1
  }

  const tear = (x: number, z: number, scale = 1): void => {
    let slot: Tear | undefined
    let nearest = Infinity
    for (const candidate of tears) {
      if (!candidate.active) continue
      const distance = Math.hypot(candidate.x - x, candidate.z - z)
      if (distance < nearest) {
        nearest = distance
        slot = candidate
      }
    }

    if (!slot || nearest > 0.6) {
      // Fresh holes take empty slots first; only a full house reuses the oldest.
      slot = tears.find((candidate) => !candidate.active)
    }
    if (!slot) {
      slot = tears.reduce(
        (oldest, candidate) => (candidate.used < oldest.used ? candidate : oldest),
        tears[0],
      )
    }

    slot.x = x
    slot.z = z
    slot.age = 0
    slot.scale = scale
    slot.used = ++tearClock
    slot.active = true
    slot.open = 0
    slot.heal = 1
    slot.radius = 0
  }

  return {
    stress,
    tear,
    apply() {
      // Every config value is read from its live section object at draw time,
      // so there is nothing to rebuild.
    },
    update(delta) {
      if (delta <= 0) return

      for (const hit of hits) {
        if (hit.amount <= 0.0005) {
          hit.amount = 0
        } else {
          hit.amount *= Math.exp(-delta * field.damping)
        }

        // The wound lingers much longer than the immediate shock wave.
        hit.memory *= Math.exp(-delta / Math.max(0.1, field.memory))
        if (hit.memory < 0.002) hit.memory = 0
      }

      for (const slot of tears) {
        if (!slot.active) continue

        slot.age += delta
        slot.open = Math.min(1, slot.age / 0.1)
        slot.heal = 1 - smoothstep(0.35, film.tearLife, slot.age)
        slot.radius = film.tear * slot.scale * slot.open * slot.heal

        if (slot.age >= film.tearLife) {
          slot.active = false
          slot.open = 0
          slot.heal = 0
          slot.radius = 0
        }
      }
    },
    draw(ctx, view) {
      if (view.width < 1 || view.height < 1) return
      const paint = ensureLayer(view)
      if (!paint) return

      paint.clearRect(0, 0, paint.canvas.width, paint.canvas.height)

      drawBase(paint, view)
      maskDisc(paint, view)
      drawRim(paint, view)
      drawHits(paint, view)
      drawTears(paint, view)

      // The thickness and the dark energy lens sit behind the membrane.
      drawBody(ctx, view)
      drawBackdrop(ctx, view)

      ctx.save()
      ctx.globalCompositeOperation = "lighter"
      ctx.globalAlpha = 1
      ctx.drawImage(layer!, 0, 0, view.width, view.height)
      ctx.restore()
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
      hits.length = 0
      tears.length = 0
    },
  }
}

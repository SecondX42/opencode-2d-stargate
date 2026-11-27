import type { StargateConfig } from "../../config"
import type { StargateTextures } from "./textures"
import { discToScreen, type MoteField, type Viewport } from "./types"

type MoteOptions = StargateConfig["motes"]

/**
 * A pool of glowing sparks. Beams leave them behind instead of a solid tail and
 * burst into them when they finish, so the effects dissolve instead of looking
 * like straight bars. Positions live in disc space and are placed by the flat
 * 2D view; every spark fades on its own and is drawn as one small sprite.
 */
export function createMoteField(
  textures: StargateTextures,
  color: string,
  options: MoteOptions,
  capacity: number,
): MoteField {
  const slots = Math.max(1, Math.floor(capacity))
  const positions = new Float32Array(slots * 3)
  const velocities = new Float32Array(slots * 3)
  const ages = new Float32Array(slots)
  const lives = new Float32Array(slots)

  // A spark only draws while `ages < lives`; start every slot dead.
  for (let index = 0; index < slots; index += 1) {
    ages[index] = 1
    lives[index] = 1
  }

  let tintColor = color
  let cursor = 0

  const emit = (x: number, y: number, z: number, count: number, speed: number, spread: number) => {
    for (let n = 0; n < count; n += 1) {
      const index = cursor
      cursor = (cursor + 1) % slots
      const base = index * 3

      positions[base] = x + (Math.random() - 0.5) * options.size
      positions[base + 1] = y + (Math.random() - 0.5) * options.size
      positions[base + 2] = z + (Math.random() - 0.5) * options.size

      const angle = Math.random() * Math.PI * 2
      const radial = (0.25 + Math.random() * 0.75) * spread
      velocities[base] = Math.cos(angle) * radial * speed
      velocities[base + 1] = (0.2 + Math.random() * 0.8) * speed
      velocities[base + 2] = Math.sin(angle) * radial * speed

      ages[index] = 0
      lives[index] = options.life * (0.55 + Math.random() * 0.9)
    }
  }

  const update = (delta: number) => {
    if (delta <= 0) return

    const damp = Math.exp(-options.drag * delta)

    for (let index = 0; index < slots; index += 1) {
      if (ages[index] >= lives[index]) continue

      const base = index * 3
      ages[index] += delta

      if (ages[index] >= lives[index]) {
        ages[index] = lives[index]
        continue
      }

      velocities[base] *= damp
      velocities[base + 1] = velocities[base + 1] * damp + options.rise * delta
      velocities[base + 2] *= damp

      positions[base] += velocities[base] * delta
      positions[base + 1] += velocities[base + 1] * delta
      positions[base + 2] += velocities[base + 2] * delta
    }
  }

  const draw = (ctx: CanvasRenderingContext2D, view: Viewport) => {
    const sprite = textures.tint(textures.mote, tintColor)
    const diameter = Math.max(1, options.size * view.unit * 1.5)
    const radius = diameter / 2
    const liftPx = view.lift * view.unit
    let additive = false

    for (let index = 0; index < slots; index += 1) {
      if (ages[index] >= lives[index]) continue

      const base = index * 3
      const progress = ages[index] / lives[index]
      const alpha = (1 - progress) * (1 - progress)
      if (alpha <= 0.004) continue

      const point = discToScreen(view, positions[base], positions[base + 2])
      const x = point.x
      const y = point.y - positions[base + 1] * liftPx

      if (x < -radius || x > view.width + radius || y < -radius || y > view.height + radius) {
        continue
      }

      if (!additive) {
        ctx.save()
        ctx.globalCompositeOperation = "lighter"
        additive = true
      }

      ctx.globalAlpha = alpha
      ctx.drawImage(sprite, x - radius, y - radius, diameter, diameter)
    }

    if (additive) ctx.restore()
  }

  return {
    emit,
    apply(nextColor) {
      // `options` is the live config section, so size, life and drag are
      // already re-read; only the tint of the pool needs to follow the edit.
      tintColor = nextColor
    },
    update,
    draw,
    dispose() {
      positions.fill(0)
      velocities.fill(0)
      ages.fill(1)
      lives.fill(1)
      cursor = 0
    },
  }
}

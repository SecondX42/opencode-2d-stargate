import type { StargateConfig } from "../../config"
import type { StargateTextures } from "./textures"
import {
  discToScreen,
  type FogEvents,
  type FrameState,
  type LaunchBeam,
  type MoteField,
  type Viewport,
} from "./types"

type LaunchOptions = StargateConfig["launch"]

type Phase = "idle" | "rise" | "fade"

/**
 * The upward beam that carries a request to the provider. It starts below the
 * disc, crosses it and leaves the frame through the top at a constant speed,
 * fading only while it is already on its way out. The frame state is refreshed
 * from the viewport, so the flight fits any zoom and panel height.
 */
export function createLaunchBeam(
  textures: StargateTextures,
  motes: MoteField,
  moteOptions: StargateConfig["motes"],
  frame: FrameState,
  options: LaunchOptions,
  scale: number,
  onStress?: (amount: number, x?: number, z?: number) => void,
  fog?: FogEvents,
  maxRadius?: () => number,
): LaunchBeam {
  let from = 0
  let to = 0

  let phase: Phase = "idle"
  let time = 0
  let x = 0
  let z = 0
  let currentY = from
  let bodyFade = 0
  let visible = false
  let wake = 0
  let crossed = false

  const place = (headY: number, fade: number) => {
    currentY = headY
    bodyFade = fade
  }

  /** The rising beam dissolves into sparks instead of dragging a solid tail. */
  const shed = (delta: number, headY: number) => {
    wake += delta * moteOptions.wake * 0.55 * scale
    const count = Math.floor(wake)
    if (count <= 0) return
    wake -= count

    for (let index = 0; index < count; index += 1) {
      const along = 0.65 + Math.random() * 0.35
      motes.emit(x, headY - options.length * along, z, 1, moteOptions.speed * 0.12, 1.4)
    }
  }

  return {
    apply() {
      // Sizes and colours are read from `options` and the textures every frame.
    },
    start() {
      from = -frame.half * 1.15
      to = frame.half * 1.15

      phase = "rise"
      time = 0
      wake = 0
      crossed = false
      visible = true

      // Leave from a point on the disc, from near the center to the same
      // near-rim margin the fire strike uses.
      const limit = Math.max(0.05, maxRadius?.() ?? options.radiusMax)
      const minRadius = Math.min(options.radiusMin, limit)
      const maxRadiusValue = Math.max(minRadius, Math.min(options.radiusMax, limit))
      const angle = Math.random() * Math.PI * 2
      const radius =
        minRadius + Math.sqrt(Math.random()) * (maxRadiusValue - minRadius)
      x = Math.cos(angle) * radius
      z = Math.sin(angle) * radius

      place(from, 1)
    },
    update(delta) {
      if (phase === "idle") return

      time += delta

      if (phase === "rise") {
        const progress = Math.min(1, time / options.riseTime)
        const headY = from + (to - from) * progress
        place(headY, 1)
        shed(delta, headY)

        // The context passes the disc almost freely: just a light shiver.
        if (!crossed && headY >= 0) {
          crossed = true
          onStress?.(0.18, x, z)
          fog?.strike(x, z, 0.18)
        }

        if (progress >= 1) {
          phase = "fade"
          time = 0
        }
        return
      }

      const progress = Math.min(1, time / options.fadeTime)
      const headY = to + progress * 1.6
      place(headY, 1 - progress)
      shed(delta, headY)
      if (progress >= 1) {
        phase = "idle"
        visible = false
        bodyFade = 0
      }
    },
    draw(ctx, view) {
      if (!visible || bodyFade <= 0.002) return

      const origin = discToScreen(view, x, z)
      // The context beam's texture has its head at the top: the body hangs
      // below the tip, which is `currentY` above the disc.
      const headY = origin.y - currentY * view.lift * view.unit
      const lengthPx = Math.max(1, options.length * view.lift * view.unit)

      const shellWidth = Math.max(1, options.radius * view.unit * 4.4)
      const coreWidth = Math.max(
        1,
        Math.min(options.coreRadius, options.radius) * view.unit * 4.4,
      )

      const shell = textures.tint(textures.launch.shell, options.color)
      const core = textures.tint(textures.launch.core, options.coreColor)
      const glow = textures.tint(textures.glow, options.coreColor)

      ctx.save()
      ctx.globalCompositeOperation = "lighter"

      ctx.globalAlpha = 0.55 * bodyFade
      ctx.drawImage(shell, origin.x - shellWidth / 2, headY, shellWidth, lengthPx)

      ctx.globalAlpha = 0.95 * bodyFade
      ctx.drawImage(core, origin.x - coreWidth / 2, headY, coreWidth, lengthPx)

      const headSize = Math.max(1, options.radius * 14 * view.unit)
      ctx.globalAlpha = 0.95 * bodyFade
      ctx.drawImage(glow, origin.x - headSize / 2, headY - headSize / 2, headSize, headSize)

      ctx.restore()
    },
    dispose() {
      phase = "idle"
      visible = false
      bodyFade = 0
      x = 0
      z = 0
      currentY = from
    },
  }
}

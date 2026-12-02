import type { StargateConfig } from "../../config"
import type { StargateTextures } from "./textures"
import {
  discToScreen,
  type FireBeam,
  type FogEvents,
  type FrameState,
  type MoteField,
  type Viewport,
} from "./types"

type BeamOptions = StargateConfig["beam"]

type Phase = "idle" | "charge" | "descend" | "press" | "pierce" | "fade"

/** The strike always presses for at least this long before breaking through. */
const MIN_PRESS = 0.3

/**
 * The fire answer beam. It gives no warning on the disc: it charges silently,
 * then a pillar slams down from above the frame, presses against the disc and
 * finally punches through. All geometry is painted each frame as two textured
 * strips, a head glow and a flare where the beam meets the membrane.
 */
export function createFireBeam(
  textures: StargateTextures,
  motes: MoteField,
  moteOptions: StargateConfig["motes"],
  frame: FrameState,
  options: BeamOptions,
  scale: number,
  onImpact?: () => void,
  onStress?: (amount: number, x?: number, z?: number) => void,
  fog?: FogEvents,
  onTear?: (x: number, z: number) => void,
  maxRadius?: () => number,
): FireBeam {
  // The tip punches through the membrane and keeps going below the disc; the
  // shaft then sinks and dissolves. Both depths are recomputed on every start
  // from the current viewport, so the ray clears the frame at any zoom.
  let sinkTo = 0
  let startY = 0

  let phase: Phase = "idle"
  let time = 0
  let flash = 0
  let burst = 0
  let currentY = 0
  let fromY = 0
  let shotTime = 0
  let pierceRequested = false
  let wake = 0
  let bodyFlicker = 1
  let bodyFade = 0
  let visible = false
  let impactOpacity = 0
  let impactScale = options.impactSize * 0.5

  let originX = 0
  let originZ = 0

  /** Leaves a thin trail of sparks along the upper body instead of a solid tail. */
  const shed = (delta: number, headY: number, rate: number, speed: number) => {
    wake += delta * rate
    const count = Math.floor(wake)
    if (count <= 0) return
    wake -= count

    for (let index = 0; index < count; index += 1) {
      const along = 0.5 + Math.random() * 0.5
      motes.emit(originX, headY + options.length * along, originZ, 1, speed, 1.2)
    }
  }

  const place = (headY: number, fade: number) => {
    currentY = headY
    bodyFade = fade
  }

  const reset = () => {
    phase = "idle"
    visible = false
    bodyFade = 0
    impactOpacity = 0
    bodyFlicker = 1
  }

  const beginPierce = () => {
    phase = "pierce"
    time = 0
    shotTime = 0
    fromY = currentY
    flash = 1
    burst = 1
    bodyFlicker = 1
    impactScale = options.impactSize * 2.6
    impactOpacity = options.impactOpacity
    onImpact?.()
    onStress?.(1, originX, originZ)
    fog?.release(originX, originZ)
    onTear?.(originX, originZ)

    // The break-through bursts the disc into sparks.
    motes.emit(
      originX,
      0.05,
      originZ,
      Math.max(8, Math.round(moteOptions.burst * scale)),
      moteOptions.speed,
      moteOptions.spread,
    )
  }

  return {
    apply() {
      // Sizes and colours are read from `options` and the textures every frame.
    },
    start() {
      sinkTo = -frame.half * 3.4
      startY = frame.half * 1.25

      phase = "charge"
      time = 0
      flash = 0
      burst = 0
      pierceRequested = false
      wake = 0
      bodyFlicker = 1
      bodyFade = 0
      visible = false
      impactOpacity = 0
      impactScale = options.impactSize * 0.5

      // Every strike lands somewhere on the disc, from near the center to a
      // margin inside the rim. `maxRadius` is supplied by the scene from the
      // live field size, so the flare and shock wave always fit.
      const limit = Math.max(0.05, maxRadius?.() ?? options.impactRadiusMax)
      const minRadius = Math.min(options.impactRadiusMin, limit)
      const maxRadiusValue = Math.max(minRadius, Math.min(options.impactRadiusMax, limit))
      const angle = Math.random() * Math.PI * 2
      const radius =
        minRadius + Math.sqrt(Math.random()) * (maxRadiusValue - minRadius)
      originX = Math.cos(angle) * radius
      originZ = Math.sin(angle) * radius
    },
    pierce() {
      if (phase === "idle" || phase === "pierce" || phase === "fade") return
      if (phase === "press") beginPierce()
      else pierceRequested = true
    },
    update(delta) {
      if (phase === "idle") return

      time += delta

      if (phase === "charge") {
        const progress = Math.min(1, time / options.chargeTime)

        // No marker on the disc: nothing is drawn until the ray actually
        // falls. Only the mist reacts, drawing toward the hidden target. The
        // curve front-loads the suction so the haze is already spun up and
        // thick before the ray drops.
        fog?.gather(originX, originZ, Math.pow(progress, 0.55))

        if (progress >= 1) {
          phase = "descend"
          time = 0
          visible = true
          place(startY, 1)
        }
        return
      }

      let headY = 0
      let fade = 1

      // One continuous shot. The tip breaks through fast, then keeps gliding
      // down with a single decelerating curve across both the pierce and fade
      // phases, so the motion never stops and starts again mid-flight.
      if (phase === "pierce" || phase === "fade") {
        shotTime += delta
        const shot = Math.min(1, shotTime / (options.pierceTime + options.fadeTime))
        headY = fromY + (sinkTo - fromY) * (1 - Math.pow(1 - shot, 2.2))
      }

      if (phase === "descend") {
        // Accelerating slam.
        const progress = Math.min(1, time / options.descendTime)
        headY = startY + (0.02 - startY) * progress * progress
        impactOpacity = 0
        shed(delta, headY, moteOptions.wake * scale, moteOptions.speed * 0.16)
        if (progress >= 1) {
          phase = "press"
          time = 0
          flash = 1
          onStress?.(0.9, originX, originZ)
          fog?.strike(originX, originZ, 0.9)
        }
      } else if (phase === "press") {
        // The beam holds one fixed line while the field fights it: only the
        // brightness breathes, the direction never moves.
        headY = 0.02
        bodyFlicker = 0.9 + 0.1 * Math.sin(time * 47)
        onStress?.(0.9, originX, originZ)
        // Keep the wiped spot open for as long as the beam grinds.
        fog?.hold(originX, originZ)
        flash = Math.max(0, flash - delta * 4)
        impactOpacity = options.impactOpacity * (0.65 + 0.35 * Math.sin(time * 18))
        impactScale = options.impactSize * (1 + 0.08 * Math.sin(time * 12))

        // A few embers smoulder up from the contact point.
        wake += delta * moteOptions.wake * 0.3 * scale
        const spores = Math.floor(wake)
        if (spores > 0) {
          wake -= spores
          motes.emit(originX, 0.05, originZ, spores, moteOptions.speed * 0.3, 1)
        }

        if (pierceRequested && time > MIN_PRESS) {
          beginPierce()
          return
        }
      } else if (phase === "pierce") {
        const progress = Math.min(1, time / options.pierceTime)
        flash = Math.max(0, 1 - progress * 1.4)
        burst = Math.max(0, burst - delta * 6)
        bodyFlicker = 1
        // It scatters into sparks, but stays bright long enough to be seen on
        // the far side of the membrane.
        fade = 1 - progress * 0.2
        shed(delta, headY, moteOptions.wake * 2.2 * scale, moteOptions.speed * 0.22)

        // A bright punch on the disc at the moment of the break-through.
        impactScale = options.impactSize * (1 + 2.2 * burst)
        impactOpacity = Math.min(
          1,
          options.impactOpacity * (1 - progress) * (0.45 + 1.2 * burst),
        )
        if (progress >= 1) {
          phase = "fade"
          time = 0
        }
      } else {
        const progress = Math.min(1, time / options.fadeTime)
        // The shaft keeps gliding on the same curve while it dissolves, so the
        // ray fades out instead of popping away.
        fade = 0.8 * Math.pow(1 - progress, 1.5)
        impactOpacity = 0
        if (progress >= 1) {
          reset()
          return
        }
      }

      place(headY, fade)
      if (phase !== "press" && phase !== "pierce") impactOpacity = 0
    },
    draw(ctx, view) {
      if (phase === "idle" || phase === "charge") return
      if (!visible || bodyFade <= 0.002) return

      const origin = discToScreen(view, originX, originZ)
      const liftPx = view.lift * view.unit
      // A laser reads as endless: the painted body runs from the tip far past
      // the top of the frame, so the shaft never shows a cut-off tail. The
      // configured `length` is a floor for when the view is zoomed in.
      const lengthPx = Math.min(Math.max(options.length, frame.half * 3) * liftPx, view.height * 4)
      if (lengthPx < 1) return

      // The tip is `currentY` above the disc; the body extends up from it.
      const headY = origin.y - currentY * liftPx
      const top = headY - lengthPx

      const shellWidth = Math.max(1, options.radius * view.unit * 4.8)
      const coreWidth = Math.max(
        1,
        Math.min(options.coreRadius, options.radius) * view.unit * 4.8,
      )

      const shell = textures.tint(textures.fire.shell, options.color)
      const core = textures.tint(textures.fire.core, options.coreColor)
      const glow = textures.tint(textures.glow, options.coreColor)
      const flare = impactOpacity > 0.002 ? textures.tint(textures.glow, options.impactColor) : null

      ctx.save()
      ctx.globalCompositeOperation = "lighter"

      ctx.globalAlpha = 0.5 * bodyFade * bodyFlicker
      ctx.drawImage(shell, origin.x - shellWidth / 2, top, shellWidth, lengthPx)

      ctx.globalAlpha = 0.95 * bodyFade * bodyFlicker
      ctx.drawImage(core, origin.x - coreWidth / 2, top, coreWidth, lengthPx)

      const headSize = Math.max(1, options.radius * 14 * view.unit * (1 + flash * 0.5))
      ctx.globalAlpha = 0.95 * bodyFade
      ctx.drawImage(glow, origin.x - headSize / 2, headY - headSize / 2, headSize, headSize)

      if (flare) {
        const radius = Math.max(1, impactScale * view.unit * 2)
        ctx.globalAlpha = Math.min(1, impactOpacity)
        ctx.drawImage(flare, origin.x - radius, origin.y - radius, radius * 2, radius * 2)
      }

      ctx.restore()
    },
    dispose() {
      reset()
      pierceRequested = false
      originX = 0
      originZ = 0
    },
  }
}

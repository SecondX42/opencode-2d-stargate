import type { StargateConfig } from "../../config"
import { createFireBeam } from "./beam"
import { createLaunchBeam } from "./launch"
import type { StargateTextures } from "./textures"
import type { FogEvents, FrameState, MoteField, Strike, Viewport } from "./types"

type LaunchOptions = StargateConfig["launch"]
type BeamOptions = StargateConfig["beam"]

const shrink = (options: LaunchOptions, scale: number): LaunchOptions => ({
  ...options,
  radius: options.radius * scale,
  coreRadius: options.coreRadius * scale,
  length: options.length * scale,
})

const shrinkBeam = (options: BeamOptions, scale: number): BeamOptions => ({
  ...options,
  radius: options.radius * scale,
  coreRadius: options.coreRadius * scale,
  length: options.length * scale,
  impactSize: options.impactSize * scale,
})

/**
 * One request/answer pair: the cool context beam and the fire strike that
 * follows it. Subagents use the same pair at a smaller scale.
 */
export function createStrike(
  textures: StargateTextures,
  motes: { launch: MoteField; fire: MoteField },
  frame: FrameState,
  config: StargateConfig,
  scale = 1,
  onImpact?: () => void,
  onStress?: (amount: number, x?: number, z?: number) => void,
  fog?: FogEvents,
  onTear?: (x: number, z: number) => void,
): Strike {
  const launchOptions = scale === 1 ? config.launch : shrink(config.launch, scale)
  const beamOptions = scale === 1 ? config.beam : shrinkBeam(config.beam, scale)

  /**
   * The live radius where a ray may land: the membrane rim minus the shock
   * wave/heat patch/tear margin. It follows `film.spread` and `field.radius`
   * when they are edited, so a strike never places its explosion outside the
   * disc.
   */
  const maxFieldRadius = () => {
    const margin =
      Math.max(config.field.radius, config.beam.impactSize, config.film.tear) + 0.1
    return Math.max(0.05, config.film.spread - margin)
  }

  const launcher = createLaunchBeam(
    textures,
    motes.launch,
    config.motes,
    frame,
    launchOptions,
    scale,
    onStress,
    fog,
    maxFieldRadius,
  )
  const beam = createFireBeam(
    textures,
    motes.fire,
    config.motes,
    frame,
    beamOptions,
    scale,
    onImpact,
    onStress,
    fog,
    onTear,
    maxFieldRadius,
  )

  // The fire strike is accepted once the blue beam has left the frame.
  let strikeIn = 0
  let pendingPierce = false

  return {
    launch() {
      launcher.start()
      strikeIn = launchOptions.riseTime
      pendingPierce = false
    },
    launchOnly() {
      pendingPierce = false
      strikeIn = 0
      launcher.start()
    },
    strikeOnly() {
      pendingPierce = false
      strikeIn = 0
      beam.start()
    },
    pierce() {
      pendingPierce = true
      beam.pierce()
    },
    apply() {
      // The main pair keeps the config sections by reference, so it already
      // sees live numbers. A subagent pair works on scaled copies: refresh them
      // from the config before the beams re-read their sizes.
      if (scale !== 1) {
        Object.assign(launchOptions, config.launch)
        launchOptions.radius *= scale
        launchOptions.coreRadius *= scale
        launchOptions.length *= scale

        Object.assign(beamOptions, config.beam)
        beamOptions.radius *= scale
        beamOptions.coreRadius *= scale
        beamOptions.length *= scale
        beamOptions.impactSize *= scale
      }

      launcher.apply()
      beam.apply()
    },
    update(delta) {
      launcher.update(delta)

      if (strikeIn > 0) {
        strikeIn -= delta
        if (strikeIn <= 0) {
          strikeIn = 0
          beam.start()
          if (pendingPierce) beam.pierce()
        }
      }

      beam.update(delta)
    },
    draw(ctx: CanvasRenderingContext2D, view: Viewport) {
      launcher.draw(ctx, view)
      beam.draw(ctx, view)
    },
    dispose() {
      launcher.dispose()
      beam.dispose()
    },
  }
}

import type { StargateConfig } from "../../config"
import { FlatCamera } from "./camera"
import { createStargateScene } from "./scene"

export type Stage = {
  controls: FlatCamera
  resize(width: number, height: number): void
  /** Shifts and scales the fixed view to keep it clear of an open overlay. */
  setFocus(insetX: number, scale: number): void
  /** Shoots the context beam up from below the disc. */
  sessionStarted(id: string): void
  /** Lets the fire beam break through the disc. */
  sessionEnded(id: string): void
  /** A subagent's step started: its own smaller beam pair. */
  subagentStarted(id: string): void
  /** A subagent's step ended: its smaller beam breaks through. */
  subagentEnded(id: string): void
  /** Test hook: only the context beam from below. */
  testFromBelow(): void
  /** Test hook: only the fire strike from above. */
  testFromAbove(): void
  /** Test hook: a subagent-sized context beam from below; each call adds one. */
  testSubagentBelow(): void
  /** Test hook: a subagent-sized fire strike from above; each call adds one. */
  testSubagentAbove(): void
  /** Applies a live config edit without rebuilding the scene. */
  apply(config: StargateConfig): void
  render(time: number, delta: number): void
  dispose(): void
}

/**
 * Creates the Canvas 2D stage on an existing canvas. Returns null only when the
 * browser refuses a 2D context, so the panel can show a fallback instead.
 */
export function createStage(canvas: HTMLCanvasElement, config: StargateConfig): Stage | null {
  const context = canvas.getContext("2d", { alpha: true })
  if (!context) return null

  const ctx = context
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"

  let dpr = Math.min(window.devicePixelRatio || 1, 2)
  let width = 1
  let height = 1

  const setSize = (nextWidth: number, nextHeight: number) => {
    if (nextWidth < 1 || nextHeight < 1) return
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
    const pixelWidth = Math.max(1, Math.round(nextWidth * nextDpr))
    const pixelHeight = Math.max(1, Math.round(nextHeight * nextDpr))
    if (
      dpr === nextDpr &&
      canvas.width === pixelWidth &&
      canvas.height === pixelHeight
    ) {
      width = nextWidth
      height = nextHeight
      return
    }

    width = nextWidth
    height = nextHeight
    dpr = nextDpr
    canvas.width = pixelWidth
    canvas.height = pixelHeight
    // Resizing resets the 2D context state; re-enable smooth sampling.
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = "high"
  }

  setSize(canvas.clientWidth || 1, canvas.clientHeight || 1)

  const controls = new FlatCamera(config.camera)
  const world = createStargateScene(config, (strength) => controls.kick(strength))

  return {
    controls,
    resize(nextWidth, nextHeight) {
      setSize(nextWidth, nextHeight)
    },
    setFocus(insetX, scale) {
      controls.focus(insetX, scale)
    },
    sessionStarted(id) {
      world.sessionStarted(id)
    },
    sessionEnded(id) {
      world.sessionEnded(id)
    },
    subagentStarted(id) {
      world.subagentStarted(id)
    },
    subagentEnded(id) {
      world.subagentEnded(id)
    },
    testFromBelow() {
      world.testFromBelow()
    },
    testFromAbove() {
      world.testFromAbove()
    },
    testSubagentBelow() {
      world.testSubagentBelow()
    },
    testSubagentAbove() {
      world.testSubagentAbove()
    },
    apply(config) {
      world.apply(config)
    },
    render(time, delta) {
      controls.update(delta)

      const view = controls.viewport(width, height, time)
      world.update(delta, view)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      world.draw(ctx, view)
    },
    dispose() {
      world.dispose()
      canvas.width = 0
      canvas.height = 0
    },
  }
}

import type { StargateConfig } from "../../config"

/**
 * Shared types for the Canvas 2D renderer.
 *
 * The stargate is an isometric 2.5D disc with a FIXED camera angle. `x`/`z` are
 * the two axes of the horizontal disc, `yaw` is the fixed isometric turn and
 * `squash` is the fixed vertical foreshortening; nothing the user does changes
 * them. Beams and sparks move on the screen-vertical axis, which scales with
 * `lift = cos(tilt)`.
 */
export type Viewport = {
  /** CSS pixels, the context is already scaled by the device pixel ratio. */
  width: number
  height: number
  /** Screen position of the disc's center, after pan, drift and camera shake. */
  cx: number
  cy: number
  /** Pixels per world unit on the disc; its radius is `film.spread * unit`. */
  unit: number
  /** Fixed isometric turn of the disc, in radians. */
  yaw: number
  cosYaw: number
  sinYaw: number
  /** Fixed vertical foreshortening of the disc (0.5 is classic 2:1 iso). */
  squash: number
  /** Screen-vertical scale of world height: cos(iso tilt). */
  lift: number
  /** Monotonic scene time in seconds. */
  time: number
}

/** Maps a point of the isometric disc to screen pixels. */
export function discToScreen(view: Viewport, x: number, z: number) {
  return {
    x: view.cx + (x * view.cosYaw - z * view.sinYaw) * view.unit,
    y: view.cy + (x * view.sinYaw + z * view.cosYaw) * view.squash * view.unit,
  }
}

/** Screen y offset of a point `height` world units above the disc. */
export function heightToScreen(view: Viewport, height: number): number {
  return -height * view.lift * view.unit
}

/**
 * Half the vertical travel of a beam, in world units. It is refreshed from the
 * viewport every frame, so a beam always starts and leaves the frame at every
 * zoom level, on any panel height.
 */
export type FrameState = { half: number }

export type FilmField = {
  /** A beam presses on the disc: a local shock, heat and a remembered wound. */
  stress(amount: number, x: number, z: number): void
  /** A break-through tears the membrane open at a point. */
  tear(x: number, z: number, scale?: number): void
  /** Re-reads the live config (colors, spread, field reaction). */
  apply(): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

/**
 * Everything a beam tells the fog. The main strike and each subagent drive the
 * same layer, so every call carries the point the beam is working on.
 */
export type FogEvents = {
  /** The beam is charging: the existing mist is drawn toward the point. */
  gather(x: number, z: number, amount: number): void
  /** The beam has landed: the mist is pushed outward and leaves a hole. */
  strike(x: number, z: number, strength: number): void
  /** Refreshed every frame while the beam grinds: the spot must not close. */
  hold(x: number, z: number): void
  /** The beam let go: the hole starts healing at once, slowly and smoothly. */
  release(x: number, z: number, strength?: number): void
}

export type FogField = FogEvents & {
  apply(): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

export type MoteField = {
  /** Puffs `count` sparks at a point, drifting up and outwards. */
  emit(x: number, y: number, z: number, count: number, speed: number, spread: number): void
  /** Re-reads the live config: spark size and tint of new emissions. */
  apply(color: string): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

export type LaunchBeam = {
  /** The context goes to the provider: a beam shoots up from below the disc. */
  start(): void
  /** Re-reads the live config: colors and radii. */
  apply(): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

export type FireBeam = {
  /** Starts charging a strike; nothing is drawn on the disc yet. */
  start(): void
  /** Streaming is over: break through the disc after the strike lands. */
  pierce(): void
  /** Re-reads the live config: colors, radii and the impact flare. */
  apply(): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

export type Strike = {
  /** Sends the context beam up and chains the fire strike after it. */
  launch(): void
  /** Fires only the upward context beam (test hook). */
  launchOnly(): void
  /** Fires only the fire strike from above (test hook). */
  strikeOnly(): void
  /** Lets the fire strike break through the disc. */
  pierce(): void
  /** Re-reads the live config for every beam in this pair. */
  apply(): void
  update(delta: number): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

export type StargateScene = {
  /** A top-level session started a step: its own full-size beam pair. */
  sessionStarted(id: string): void
  /** That session's step ended: its full-size beam breaks through. */
  sessionEnded(id: string): void
  /** A subagent's step started: its own smaller beam pair. */
  subagentStarted(id: string): void
  /** A subagent's step ended: its smaller beam breaks through. */
  subagentEnded(id: string): void
  /** Test hook: only the context beam from below; each call is a new beam. */
  testFromBelow(): void
  /** Test hook: only the fire strike from above; each call is a new strike. */
  testFromAbove(): void
  /** Test hook: a subagent-sized context beam from below; each call is a new beam. */
  testSubagentBelow(): void
  /** Test hook: a subagent-sized fire strike from above; each call is a new strike. */
  testSubagentAbove(): void
  /** Re-reads the live config for every layer in the scene. */
  apply(config: StargateConfig): void
  update(delta: number, view: Viewport): void
  draw(ctx: CanvasRenderingContext2D, view: Viewport): void
  dispose(): void
}

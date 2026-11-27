import type { StargateConfig } from "../../config"
import type { Viewport } from "./types"

type CameraOptions = StargateConfig["camera"]

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * Ten world units map to this share of the available width, bounded by the
 * vertically squashed height. Because the isometric disc is half as tall as it
 * is wide, fitting it by width uses the window much better than fitting by the
 * smaller side.
 */
const FRAME_WORLD = 10
const FRAME_FIT = 0.98

/**
 * Fixed isometric projection: 45° around the vertical axis and a 2:1 vertical
 * foreshortening. The framing is constant — it cannot be panned, zoomed or
 * turned by hand, so the disc always reads the same way.
 */
const ISO_YAW = Math.PI / 4
const ISO_SQUASH = 0.5
const ISO_LIFT = Math.sqrt(1 - ISO_SQUASH * ISO_SQUASH)

/**
 * A fixed 2.5D camera. `camera.zoom` is only a config-level scale; the idle
 * drift and the strike kick are the only things that move the view.
 */
export class FlatCamera {
  /** Turned off under `prefers-reduced-motion`. */
  driftEnabled = true

  private readonly options: CameraOptions
  private shake = 0
  private insetX = 0
  private goalInsetX = 0
  private scale = 1
  private goalScale = 1

  constructor(options: CameraOptions) {
    this.options = options
  }

  update(delta: number) {
    const ease = 1 - Math.exp(-delta * 8)
    this.insetX += (this.goalInsetX - this.insetX) * ease
    this.scale += (this.goalScale - this.scale) * ease

    this.shake *= Math.exp(-delta * 16)
    if (this.shake < 0.0005) this.shake = 0
  }

  /** A short screen-space punch, used when a strike breaks through the disc. */
  kick(amount: number) {
    this.shake = Math.max(this.shake, amount)
  }

  /**
   * Nudges the fixed view sideways and slightly down in scale, so an overlay
   * such as the settings panel does not hide the middle of the portal. Eased
   * by `update`, and never controlled by the pointer.
   */
  focus(insetX: number, scale: number) {
    this.goalInsetX = insetX
    this.goalScale = clamp(scale, 0.3, 2)
  }

  /** The flat 2D view for one frame. */
  viewport(width: number, height: number, time: number): Viewport {
    const fitHeight = height / Math.max(0.02, ISO_SQUASH)
    const base = (Math.min(width, fitHeight) * FRAME_FIT) / FRAME_WORLD
    const unit =
      base * clamp(this.options.zoom, this.options.minZoom, this.options.maxZoom) * this.scale

    const drift = this.driftEnabled ? this.options.drift : 0
    const driftX = Math.sin(time * this.options.driftSpeed) * drift * unit
    const driftY = Math.cos(time * this.options.driftSpeed * 0.83 + 0.7) * drift * unit * 0.7

    const shake = this.shake * unit
    const shakeX = (Math.random() - 0.5) * shake
    const shakeY = (Math.random() - 0.5) * shake

    return {
      width,
      height,
      cx: width / 2 + this.insetX + driftX + shakeX,
      cy: height / 2 + driftY + shakeY,
      unit,
      yaw: ISO_YAW,
      cosYaw: Math.cos(ISO_YAW),
      sinYaw: Math.sin(ISO_YAW),
      squash: ISO_SQUASH,
      lift: ISO_LIFT,
      time,
    }
  }
}

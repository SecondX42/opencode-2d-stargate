/**
 * Runtime configuration of the stargate panel, shared by the server part (which
 * reads `2d-stargate.config.json` next to the plugin) and the GUI part (which
 * renders it with the Canvas 2D API). Every value is optional in the file;
 * missing or invalid fields fall back to the defaults below.
 *
 * Lengths are expressed in "world units" of the flat portal disc. Ten world
 * units span almost the whole smaller panel side; `camera.zoom` scales that.
 * There is no perspective and no rotation: the disc is always a perfect circle.
 */

export type StargateConfig = {
  panel: {
    /** Minimum height of the floating window content in CSS pixels. */
    minHeight: number
    /** Three stops of the vertical background gradient, used as a fallback. */
    background: string[]
  }
  window: {
    /** Smallest width the floating window can be resized to, CSS pixels. */
    minWidth: number
    /** Smallest height the floating window can be resized to, CSS pixels. */
    minHeight: number
  }
  film: {
    /** Tint of the 2D energy membrane covering the portal. */
    color: string
    /** Overall strength of the membrane. */
    opacity: number
    /** Outer extent of the membrane in the portal; the energy fades out there. */
    spread: number
    /** Radius the membrane tears open at a break-through, world units. */
    tear: number
    /** Seconds the tear takes to heal. */
    tearLife: number
  }
  beam: {
    /** Outer flame color and the white-hot core. */
    color: string
    coreColor: string
    /** Radii of the outer glow strip and the white-hot core strip. */
    radius: number
    coreRadius: number
    /** Minimum visible length of the falling pillar; the body always extends past the frame. */
    length: number
    /** Seconds the target mark charges before the pillar falls. */
    chargeTime: number
    /** Seconds for the beam to reach the disc. */
    descendTime: number
    /** Seconds for the tip to shoot through the disc and below the frame. */
    pierceTime: number
    /** Seconds the shaft keeps sinking and dissolving after the break-through. */
    fadeTime: number
    /** Camera punch on the break-through, in world units; 0 disables it. */
    impactKick: number
    /** Higher values keep the glow closer to the beam head. */
    falloff: number
    impactColor: string
    impactSize: number
    impactOpacity: number
    /** Strike radius range on the disc, in world units; keep inside the membrane. */
    impactRadiusMin: number
    impactRadiusMax: number
  }
  launch: {
    /** Cool beam that carries the context up, and its white-hot core. */
    color: string
    coreColor: string
    radius: number
    coreRadius: number
    /** Length of the rising pillar, in world units. */
    length: number
    /** Seconds for the beam to cross the whole frame. */
    riseTime: number
    fadeTime: number
    /** Higher values keep the glow closer to the beam head. */
    falloff: number
    /** Launch radius range on the disc, in world units. */
    radiusMin: number
    radiusMax: number
  }
  subagent: {
    /** How much smaller a subagent's beam pair is than the main one. */
    scale: number
    /** How many subagent strikes can exist at once. */
    max: number
  }
  motes: {
    /** World size of one spark. */
    size: number
    /** Seconds a spark lives. */
    life: number
    /** Sparks in the break-through burst. */
    burst: number
    /** Initial spark speed, world units per second. */
    speed: number
    /** How wide a burst fans out. */
    spread: number
    /** Velocity damping per second, higher stops sparks sooner. */
    drag: number
    /** Upward drift of cooling sparks. */
    rise: number
    /** Sparks per second left behind a moving beam. */
    wake: number
  }
  field: {
    /** How deeply the 2D membrane reacts: wound dimming and ripple weight. */
    wobble: number
    /** Radius of the dented area, in world units. */
    radius: number
    /** Oscillation speed of the stressed spot. */
    speed: number
    /** How fast the vibration settles. */
    damping: number
    /** Seconds the membrane keeps reacting to a strike after it lands. */
    memory: number
  }
  fog: {
    /** Tint of the mist lying inside the portal. */
    color: string
    /** Overall strength of the layer. */
    opacity: number
    /** How thick the resting mist is. */
    density: number
    /** Seconds the hole takes to heal; it starts closing right away. */
    life: number
    /** How strongly the mist is pulled toward a charging strike, 0..1+. */
    gather: number
    /** Size the cleared spot keeps while the beam still grinds, 0..1. */
    hold: number
    /** Noise frequency of the mist. */
    scale: number
    /** Stacked mist sheets; more sheets read deeper but cost more fill. */
    layers: number
    /** Vertical gap between mist sheets, in world units. */
    thickness: number
    /** How strongly a charging strike draws the existing mist toward the target. */
    thicken: number
    /** How fast the mist density settles back to rest, per second. */
    relax: number
    /** How fast beam-driven currents die out, per second. */
    damp: number
    /** Soft billboard puffs that give the mist volume; 0 disables them. */
    puffs: number
  }
  camera: {
    /** Initial 2D zoom; 1 fits ten world units to the smaller panel side. */
    zoom: number
    minZoom: number
    maxZoom: number
    /** Idle sway of the flat portal, in world units; 0 disables it. */
    drift: number
    /** Radians per second of the idle sway. */
    driftSpeed: number
  }
}

export const DEFAULT_CONFIG: StargateConfig = {
  panel: {
    minHeight: 250,
    background: ["#02060d", "#000409", "#000206"],
  },
  window: {
    minWidth: 240,
    minHeight: 160,
  },
  film: {
    color: "#7fdcff",
    opacity: 0.36,
    spread: 4.6,
    tear: 0.55,
    tearLife: 1.2,
  },
  beam: {
    color: "#ff6f24",
    coreColor: "#fff4dc",
    radius: 0.075,
    coreRadius: 0.032,
    length: 6.5,
    chargeTime: 1.4,
    descendTime: 0.14,
    pierceTime: 0.45,
    fadeTime: 0.35,
    impactKick: 0.09,
    falloff: 0.9,
    impactColor: "#ffb877",
    impactSize: 0.55,
    impactOpacity: 0.9,
    impactRadiusMin: 0.2,
    impactRadiusMax: 8,
  },
  launch: {
    color: "#7fdcff",
    coreColor: "#eafcff",
    radius: 0.06,
    coreRadius: 0.026,
    length: 2.4,
    riseTime: 0.3,
    fadeTime: 0.12,
    falloff: 1.2,
    radiusMin: 0.2,
    radiusMax: 8,
  },
  subagent: {
    scale: 0.45,
    max: 4,
  },
  motes: {
    size: 0.075,
    life: 1.2,
    burst: 56,
    speed: 1.25,
    spread: 0.8,
    drag: 1.8,
    rise: 0.55,
    wake: 80,
  },
  field: {
    wobble: 0.1,
    radius: 1.9,
    speed: 46,
    damping: 4.5,
    memory: 2.6,
  },
  fog: {
    color: "#aac6da",
    opacity: 0.68,
    density: 0.46,
    life: 4,
    gather: 1.2,
    hold: 0.6,
    scale: 1.1,
    layers: 3,
    thickness: 0.34,
    thicken: 1,
    relax: 0.5,
    damp: 3,
    puffs: 44,
  },
  camera: {
    zoom: 1,
    minZoom: 0.6,
    maxZoom: 1.8,
    drift: 0.12,
    driftSpeed: 0.35,
  },
}

/**
 * Copies every section of `source` into `target` in place, one leaf at a time.
 * The scene holds references to sections such as `config.film`, so live edits
 * must mutate those same objects instead of replacing them.
 */
export function assignConfig(target: StargateConfig, source: StargateConfig): void {
  const out = target as unknown as Record<string, Record<string, unknown>>
  const input = source as unknown as Record<string, Record<string, unknown>>

  for (const section of Object.keys(input)) {
    const from = input[section]
    const to = (out[section] ??= {})
    for (const key of Object.keys(from)) {
      const value = from[key]
      to[key] = Array.isArray(value) ? [...value] : value
    }
  }
}

/** A shallow copy per section, so a Solid signal sees a new object on every edit. */
export function snapshotConfig(config: StargateConfig): StargateConfig {
  return {
    panel: { ...config.panel, background: [...config.panel.background] },
    window: { ...config.window },
    film: { ...config.film },
    beam: { ...config.beam },
    launch: { ...config.launch },
    subagent: { ...config.subagent },
    motes: { ...config.motes },
    field: { ...config.field },
    fog: { ...config.fog },
    camera: { ...config.camera },
  }
}

const clamp = (value: unknown, min: number, max: number, fallback: number) => {
  const number = typeof value === "number" ? value : Number(value)
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback
}

const integer = (value: unknown, min: number, max: number, fallback: number) =>
  Math.round(clamp(value, min, max, fallback))

const color = (value: unknown, fallback: string) =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value.trim()) ? value.trim().toLowerCase() : fallback

const palette = (value: unknown, fallback: string[]) => {
  const list = (Array.isArray(value) ? value : [])
    .map((entry) => color(entry, fallback[0]))
    .slice(0, 8)

  return list.length ? list : [...fallback]
}

const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}

/**
 * Turns arbitrary parsed JSON into a complete config: unknown keys are ignored,
 * every number is clamped, colors must be `#rrggbb`, and lists are bounded.
 */
export function normalizeConfig(raw: unknown): StargateConfig {
  const root = object(raw)
  const panel = object(root.panel)
  const windowSettings = object(root.window)
  const film = object(root.film)
  const beam = object(root.beam)
  const launch = object(root.launch)
  const subagent = object(root.subagent)
  const motes = object(root.motes)
  const field = object(root.field)
  const fog = object(root.fog)
  const camera = object(root.camera)

  const background = palette(panel.background, DEFAULT_CONFIG.panel.background)
  while (background.length < 3) background.push(background[background.length - 1])

  const minZoom = clamp(
    camera.minZoom,
    0.2,
    4,
    DEFAULT_CONFIG.camera.minZoom,
  )
  const maxZoom = Math.max(
    minZoom,
    clamp(camera.maxZoom, 0.3, 6, DEFAULT_CONFIG.camera.maxZoom),
  )
  const zoom = clamp(camera.zoom, minZoom, maxZoom, DEFAULT_CONFIG.camera.zoom)

  const beamRadius = clamp(beam.radius, 0.01, 1, DEFAULT_CONFIG.beam.radius)
  const beamCoreRadius = Math.min(
    beamRadius,
    clamp(beam.coreRadius, 0.004, 1, DEFAULT_CONFIG.beam.coreRadius),
  )
  const impactRadiusMin = clamp(
    beam.impactRadiusMin,
    0,
    8,
    DEFAULT_CONFIG.beam.impactRadiusMin,
  )
  const impactRadiusMax = Math.max(
    impactRadiusMin,
    clamp(beam.impactRadiusMax, 0, 8, DEFAULT_CONFIG.beam.impactRadiusMax),
  )

  const launchRadius = clamp(launch.radius, 0.01, 1, DEFAULT_CONFIG.launch.radius)
  const launchCoreRadius = Math.min(
    launchRadius,
    clamp(launch.coreRadius, 0.004, 1, DEFAULT_CONFIG.launch.coreRadius),
  )
  const launchRadiusMin = clamp(launch.radiusMin, 0, 8, DEFAULT_CONFIG.launch.radiusMin)
  const launchRadiusMax = Math.max(
    launchRadiusMin,
    clamp(launch.radiusMax, 0, 8, DEFAULT_CONFIG.launch.radiusMax),
  )

  return {
    panel: {
      minHeight: clamp(panel.minHeight, 200, 900, DEFAULT_CONFIG.panel.minHeight),
      background,
    },
    window: {
      minWidth: clamp(
        windowSettings.minWidth,
        160,
        2000,
        DEFAULT_CONFIG.window.minWidth,
      ),
      minHeight: clamp(
        windowSettings.minHeight,
        100,
        1400,
        DEFAULT_CONFIG.window.minHeight,
      ),
    },
    film: {
      color: color(film.color, DEFAULT_CONFIG.film.color),
      opacity: clamp(film.opacity, 0, 1, DEFAULT_CONFIG.film.opacity),
      spread: clamp(film.spread, 0.5, 10, DEFAULT_CONFIG.film.spread),
      tear: clamp(film.tear, 0.05, 3, DEFAULT_CONFIG.film.tear),
      tearLife: clamp(film.tearLife, 0.2, 6, DEFAULT_CONFIG.film.tearLife),
    },
    beam: {
      color: color(beam.color, DEFAULT_CONFIG.beam.color),
      coreColor: color(beam.coreColor, DEFAULT_CONFIG.beam.coreColor),
      radius: beamRadius,
      coreRadius: beamCoreRadius,
      length: clamp(beam.length, 0.5, 12, DEFAULT_CONFIG.beam.length),
      chargeTime: clamp(beam.chargeTime, 0.1, 8, DEFAULT_CONFIG.beam.chargeTime),
      descendTime: clamp(beam.descendTime, 0.05, 5, DEFAULT_CONFIG.beam.descendTime),
      pierceTime: clamp(beam.pierceTime, 0.05, 5, DEFAULT_CONFIG.beam.pierceTime),
      fadeTime: clamp(beam.fadeTime, 0.05, 5, DEFAULT_CONFIG.beam.fadeTime),
      impactKick: clamp(beam.impactKick, 0, 0.4, DEFAULT_CONFIG.beam.impactKick),
      falloff: clamp(beam.falloff, 0.1, 6, DEFAULT_CONFIG.beam.falloff),
      impactColor: color(beam.impactColor, DEFAULT_CONFIG.beam.impactColor),
      impactSize: clamp(beam.impactSize, 0.05, 3, DEFAULT_CONFIG.beam.impactSize),
      impactOpacity: clamp(beam.impactOpacity, 0, 1, DEFAULT_CONFIG.beam.impactOpacity),
      impactRadiusMin,
      impactRadiusMax,
    },
    launch: {
      color: color(launch.color, DEFAULT_CONFIG.launch.color),
      coreColor: color(launch.coreColor, DEFAULT_CONFIG.launch.coreColor),
      radius: launchRadius,
      coreRadius: launchCoreRadius,
      length: clamp(launch.length, 0.5, 12, DEFAULT_CONFIG.launch.length),
      riseTime: clamp(launch.riseTime, 0.05, 5, DEFAULT_CONFIG.launch.riseTime),
      fadeTime: clamp(launch.fadeTime, 0.05, 5, DEFAULT_CONFIG.launch.fadeTime),
      falloff: clamp(launch.falloff, 0.1, 6, DEFAULT_CONFIG.launch.falloff),
      radiusMin: launchRadiusMin,
      radiusMax: launchRadiusMax,
    },
    subagent: {
      scale: clamp(subagent.scale, 0.1, 1, DEFAULT_CONFIG.subagent.scale),
      max: integer(subagent.max, 1, 12, DEFAULT_CONFIG.subagent.max),
    },
    motes: {
      size: clamp(motes.size, 0.005, 0.4, DEFAULT_CONFIG.motes.size),
      life: clamp(motes.life, 0.15, 5, DEFAULT_CONFIG.motes.life),
      burst: integer(motes.burst, 0, 400, DEFAULT_CONFIG.motes.burst),
      speed: clamp(motes.speed, 0, 8, DEFAULT_CONFIG.motes.speed),
      spread: clamp(motes.spread, 0, 3, DEFAULT_CONFIG.motes.spread),
      drag: clamp(motes.drag, 0, 12, DEFAULT_CONFIG.motes.drag),
      rise: clamp(motes.rise, -3, 6, DEFAULT_CONFIG.motes.rise),
      wake: clamp(motes.wake, 0, 400, DEFAULT_CONFIG.motes.wake),
    },
    field: {
      wobble: clamp(field.wobble, 0, 0.3, DEFAULT_CONFIG.field.wobble),
      radius: clamp(field.radius, 0.2, 6, DEFAULT_CONFIG.field.radius),
      speed: clamp(field.speed, 1, 200, DEFAULT_CONFIG.field.speed),
      damping: clamp(field.damping, 0.1, 30, DEFAULT_CONFIG.field.damping),
      memory: clamp(field.memory, 0.1, 10, DEFAULT_CONFIG.field.memory),
    },
    fog: {
      color: color(fog.color, DEFAULT_CONFIG.fog.color),
      opacity: clamp(fog.opacity, 0, 1, DEFAULT_CONFIG.fog.opacity),
      density: clamp(fog.density, 0, 2, DEFAULT_CONFIG.fog.density),
      life: clamp(fog.life, 0.3, 8, DEFAULT_CONFIG.fog.life),
      gather: clamp(fog.gather, 0, 2, DEFAULT_CONFIG.fog.gather),
      hold: clamp(fog.hold, 0, 1, DEFAULT_CONFIG.fog.hold),
      scale: clamp(fog.scale, 0.2, 8, DEFAULT_CONFIG.fog.scale),
      layers: integer(fog.layers, 1, 4, DEFAULT_CONFIG.fog.layers),
      thickness: clamp(fog.thickness, 0, 1.5, DEFAULT_CONFIG.fog.thickness),
      thicken: clamp(fog.thicken, 0, 3, DEFAULT_CONFIG.fog.thicken),
      relax: clamp(fog.relax, 0.05, 3, DEFAULT_CONFIG.fog.relax),
      damp: clamp(fog.damp, 0.5, 12, DEFAULT_CONFIG.fog.damp),
      puffs: integer(fog.puffs, 0, 80, DEFAULT_CONFIG.fog.puffs),
    },
    camera: {
      zoom,
      minZoom,
      maxZoom,
      drift: clamp(camera.drift, 0, 1.5, DEFAULT_CONFIG.camera.drift),
      driftSpeed: clamp(camera.driftSpeed, 0, 4, DEFAULT_CONFIG.camera.driftSpeed),
    },
  }
}

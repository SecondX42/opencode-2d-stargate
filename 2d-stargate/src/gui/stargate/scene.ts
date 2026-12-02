import type { StargateConfig } from "../../config"
import { assignConfig } from "../../config"
import { createFilm } from "./film"
import { createFog } from "./fog"
import { createMoteField } from "./motes"
import { createStrike } from "./strike"
import { createTextures, type StargateTextures } from "./textures"
import type { FogEvents, FrameState, StargateScene, Strike, Viewport } from "./types"

/** A fixed point of the 2D star field behind the disc. */
type Star = {
  x: number
  y: number
  size: number
  brightness: number
  phase: number
}

const makeStars = (count: number): Star[] =>
  Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.4 + Math.random() * 1.5,
    brightness: 0.18 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
  }))

/**
 * Builds the whole flat stargate: a 2D star field, the circular energy portal,
 * the mist inside it and both beams. Everything is drawn with the Canvas 2D
 * API; there is no WebGL context and no 3D object anywhere.
 */
export function createStargateScene(
  config: StargateConfig,
  onImpact?: (strength: number) => void,
): StargateScene {
  const textures: StargateTextures = createTextures(config)
  // Refreshed from the viewport on every frame, so beams always start off
  // screen and finish off screen whatever the panel size or zoom is.
  const frame: FrameState = { half: 9 }
  const film = createFilm(config)
  const fog = createFog(config.fog, config.film, textures)

  const fogFor = (scale: number): FogEvents => ({
    gather: (x, z, amount) => fog.gather(x, z, amount * scale),
    strike: (x, z, strength) => fog.strike(x, z, strength * scale),
    hold: (x, z) => fog.hold(x, z),
    release: (x, z) => fog.release(x, z, scale),
  })

  // Sparks: the blue beam leaves them while rising, the fire strike breaks
  // apart into them when it punches through.
  const motes = {
    launch: createMoteField(textures, config.launch.color, config.motes, 320),
    fire: createMoteField(textures, config.beam.impactColor, config.motes, 640),
  }

  const newMainStrike = () =>
    createStrike(
      textures,
      motes,
      frame,
      config,
      1,
      () => onImpact?.(config.beam.impactKick),
      (amount, x, z) => {
        if (x !== undefined && z !== undefined) film.stress(amount, x, z)
      },
      fogFor(1),
      (x, z) => film.tear(x, z),
    )

  // Every top-level session gets its own full-size pair, so two chats that
  // stream at the same time leave two independent beams on the disc. The cap
  // only exists so a long-lived app cannot grow the pool forever.
  const SESSION_MAX = 12
  const sessions = new Map<string, Strike>()

  const dropSession = (id: string) => {
    const strike = sessions.get(id)
    if (!strike) return
    strike.dispose()
    sessions.delete(id)
  }

  const sessionStrike = (id: string) => {
    const existing = sessions.get(id)
    if (existing) return existing

    while (sessions.size >= SESSION_MAX) {
      const oldest = sessions.keys().next().value
      if (oldest === undefined) break
      dropSession(oldest)
    }

    const strike = newMainStrike()
    sessions.set(id, strike)
    return strike
  }

  // Full-scale test beams: each press adds an independent pair, so five quick
  // clicks leave five beams on the disc. Only the oldest one is dropped once
  // the pool fills up.
  const TEST_MAIN_MAX = 16
  const testMains = new Map<string, Strike>()
  let testMainId = 0

  const spawnTestMain = () => {
    if (testMains.size >= TEST_MAIN_MAX) {
      const oldest = testMains.keys().next().value
      if (oldest !== undefined) {
        const strike = testMains.get(oldest)
        strike?.dispose()
        testMains.delete(oldest)
      }
    }

    testMainId += 1
    const id = `test-main:${testMainId}`
    const strike = newMainStrike()
    testMains.set(id, strike)
    return strike
  }

  // Each subagent gets its own smaller pair, capped by `subagent.max`. The
  // scale is read when a pair is created, so changing it live affects the next
  // subagent while the existing pairs keep their size.
  const subs = new Map<string, Strike>()
  const subMax = config.subagent.max

  const newSubStrike = (scale = config.subagent.scale) =>
    createStrike(
      textures,
      motes,
      frame,
      config,
      scale,
      () => onImpact?.(config.beam.impactKick * scale),
      (amount, x, z) => {
        if (x !== undefined && z !== undefined) film.stress(amount, x, z)
      },
      fogFor(scale),
      (x, z) => film.tear(x, z, scale),
    )

  const dropSub = (id: string) => {
    const strike = subs.get(id)
    if (!strike) return
    strike.dispose()
    subs.delete(id)
  }

  const sub = (id: string) => {
    const existing = subs.get(id)
    if (existing) return existing

    if (subs.size >= subMax) {
      const oldest = subs.keys().next().value
      if (oldest !== undefined) dropSub(oldest)
    }

    const strike = newSubStrike()
    subs.set(id, strike)
    return strike
  }

  // Test presses each add a fresh subagent-sized strike instead of restarting
  // the same beam, so five quick clicks leave five independent beams on the
  // disc. The pool is deliberately larger than `subagent.max`, and only the
  // oldest test pair is dropped once it fills up.
  const TEST_SUB_MAX = 16
  const testSubs = new Map<string, Strike>()
  const pendingTestPierces: { strike: Strike; in: number }[] = []
  let testSubId = 0

  const spawnTestSub = () => {
    if (testSubs.size >= TEST_SUB_MAX) {
      const oldest = testSubs.keys().next().value
      if (oldest !== undefined) {
        const strike = testSubs.get(oldest)
        strike?.dispose()
        testSubs.delete(oldest)
      }
    }

    testSubId += 1
    const id = `test:${testSubId}`
    const strike = newSubStrike()
    testSubs.set(id, strike)
    return strike
  }

  const stars = makeStars(150)

  /** Nebula haze and stars behind the portal. The host supplies the gradient. */
  const drawSpace = (ctx: CanvasRenderingContext2D, view: Viewport) => {
    const radius = Math.max(view.width, view.height) * 0.75
    const nebula = ctx.createRadialGradient(
      view.cx,
      view.cy - view.height * 0.08,
      0,
      view.cx,
      view.cy - view.height * 0.08,
      radius,
    )
    nebula.addColorStop(0, "rgba(70, 150, 220, 0.10)")
    nebula.addColorStop(0.45, "rgba(40, 90, 150, 0.05)")
    nebula.addColorStop(1, "rgba(0, 0, 0, 0)")

    ctx.save()
    ctx.globalCompositeOperation = "lighter"
    ctx.fillStyle = nebula
    ctx.fillRect(0, 0, view.width, view.height)

    for (const star of stars) {
      const twinkle = 0.75 + 0.25 * Math.sin(view.time * 0.8 + star.phase)
      const alpha = star.brightness * twinkle
      const x = view.cx + (star.x - 0.5) * view.width * 1.15
      const y = view.cy + (star.y - 0.5) * view.height * 1.15

      ctx.globalAlpha = alpha
      ctx.fillStyle = star.brightness > 0.62 ? "#cfeeff" : "#7fb8e8"
      ctx.beginPath()
      ctx.arc(x, y, star.size, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
  }

  const drawStrikes = (ctx: CanvasRenderingContext2D, view: Viewport) => {
    for (const strike of sessions.values()) strike.draw(ctx, view)
    for (const strike of testMains.values()) strike.draw(ctx, view)
    for (const strike of subs.values()) strike.draw(ctx, view)
    for (const strike of testSubs.values()) strike.draw(ctx, view)
  }

  return {
    sessionStarted(id) {
      sessionStrike(id).launch()
    },
    sessionEnded(id) {
      sessions.get(id)?.pierce()
    },
    subagentStarted(id) {
      sub(id).launch()
    },
    subagentEnded(id) {
      subs.get(id)?.pierce()
    },
    testFromBelow() {
      spawnTestMain().launchOnly()
    },
    testFromAbove() {
      const strike = spawnTestMain()
      strike.strikeOnly()
      // Let it charge, land and grind for a moment, then break through on its own.
      pendingTestPierces.push({
        strike,
        in: config.beam.chargeTime + config.beam.descendTime + 0.9,
      })
    },
    testSubagentBelow() {
      spawnTestSub().launchOnly()
    },
    testSubagentAbove() {
      const strike = spawnTestSub()
      strike.strikeOnly()
      // Same rhythm as the main test: charge, land, grind, then break through.
      pendingTestPierces.push({
        strike,
        in: config.beam.chargeTime + config.beam.descendTime + 0.9,
      })
    },
    apply(next) {
      // The layers hold the same section objects (`config.film`, `config.fog`,
      // ...) inside their closures, so copying leaf values keeps every
      // reference valid and only the derived materials need a refresh.
      assignConfig(config, next)

      film.apply()
      fog.apply()
      motes.launch.apply(config.launch.color)
      motes.fire.apply(config.beam.impactColor)

      for (const strike of sessions.values()) strike.apply()
      for (const strike of testMains.values()) strike.apply()
      for (const strike of subs.values()) strike.apply()
      for (const strike of testSubs.values()) strike.apply()
    },
    update(delta, view) {
      // Enough world units to start and finish every beam outside the panel,
      // regardless of zoom or how tall the side panel currently is.
      frame.half = Math.max(
        6,
        view.height / (2 * Math.max(0.001, view.unit * view.lift)) + 1.5,
      )

      for (const strike of sessions.values()) strike.update(delta)

      for (let index = pendingTestPierces.length - 1; index >= 0; index -= 1) {
        const pending = pendingTestPierces[index]
        pending.in -= delta
        if (pending.in > 0) continue
        pending.strike.pierce()
        pendingTestPierces.splice(index, 1)
      }

      for (const strike of testMains.values()) strike.update(delta)
      for (const strike of subs.values()) strike.update(delta)
      for (const strike of testSubs.values()) strike.update(delta)

      motes.launch.update(delta)
      motes.fire.update(delta)
      fog.update(delta)
      film.update(delta)
    },
    draw(ctx, view) {
      drawSpace(ctx, view)

      // The portal is the only solid layer. The membrane is drawn first, the
      // mist lies inside it, and the beams and sparks are additive on top of
      // everything.
      film.draw(ctx, view)
      fog.draw(ctx, view)
      drawStrikes(ctx, view)
      motes.launch.draw(ctx, view)
      motes.fire.draw(ctx, view)
    },
    dispose() {
      for (const strike of sessions.values()) strike.dispose()
      for (const strike of testMains.values()) strike.dispose()
      for (const strike of subs.values()) strike.dispose()
      for (const strike of testSubs.values()) strike.dispose()
      sessions.clear()
      testMains.clear()
      subs.clear()
      testSubs.clear()
      pendingTestPierces.length = 0

      motes.launch.dispose()
      motes.fire.dispose()
      fog.dispose()
      film.dispose()
      textures.dispose()
      stars.length = 0
    },
  }
}

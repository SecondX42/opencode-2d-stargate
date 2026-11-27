import rawConfig from "../2d-stargate.config.json"
import { normalizeConfig } from "../src/config"
import { createStage } from "../src/gui/stargate/stage"

const params = new URLSearchParams(location.search)

// A fixed seed makes every headless frame show the same scene: the star field,
// the gas and the random strike point all line up across separate screenshots.
if (params.has("seed")) {
  let state = Number(params.get("seed")) >>> 0
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const config = normalizeConfig(rawConfig)

// Tuning overrides for headless screenshots.
for (const [key, section, field] of [
  ["fogOpacity", "fog", "opacity"],
  ["filmOpacity", "film", "opacity"],
  ["density", "fog", "density"],
  ["zoom", "camera", "zoom"],
  ["drift", "camera", "drift"],
  ["impactMin", "beam", "impactRadiusMin"],
  ["impactMax", "beam", "impactRadiusMax"],
  ["launchMax", "launch", "radiusMax"],
] as const) {
  const value = Number(params.get(key))
  if (Number.isFinite(value) && params.has(key)) {
    ;(config[section] as unknown as Record<string, number>)[field] = value
  }
}

if (params.get("fog") === "0") config.fog.opacity = 0

const panel = document.querySelector<HTMLDivElement>("#stage")!
const canvas = document.querySelector<HTMLCanvasElement>("#canvas")!
const buildStart = performance.now()
const stage = createStage(canvas, config)
const buildMs = performance.now() - buildStart

if (!stage) throw new Error("Canvas 2D is not available")

const resize = () => {
  const rect = panel.getBoundingClientRect()
  stage.resize(rect.width, rect.height)
}

new ResizeObserver(resize).observe(panel)
resize()

let frame = 0
let last = performance.now()

const loop = (now: number) => {
  const delta = Math.min(0.05, (now - last) / 1000)
  last = now
  stage.render(now / 1000, delta)
  frame = requestAnimationFrame(loop)
}

document.querySelector("#below")?.addEventListener("click", () => stage.testFromBelow())
document.querySelector("#above")?.addEventListener("click", () => stage.testFromAbove())
document.querySelector("#sub-below")?.addEventListener("click", () => stage.testSubagentBelow())
document.querySelector("#sub-above")?.addEventListener("click", () => stage.testSubagentAbove())

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(frame)
  stage.dispose()
})

// The preview page is also handy from the console while tuning.
Object.assign(window, { stage, config })

// A few URL scenarios make headless screenshots deterministic while tuning:
//   ?scenario=launch  a cool beam from below
//   ?scenario=fire    a fire strike pressing on the plane
//   ?scenario=pierce  a fire strike that breaks through and tears the plane
//   ?scenario=subs    several small subagent strikes at once
//   &freeze=2500      simulate that many ms, then stop for a screenshot
const scenario = params.get("scenario")
const actions: { at: number; run: () => void }[] = []

if (scenario === "launch") {
  actions.push({ at: 0.05, run: () => stage.testFromBelow() })
} else if (scenario === "fire") {
  actions.push({ at: 0.05, run: () => stage.testFromAbove() })
} else if (scenario === "pierce") {
  actions.push({
    at: 0.05,
    run: () => {
      stage.launch()
      stage.beamPierce()
    },
  })
} else if (scenario === "subs") {
  actions.push({ at: 0.05, run: () => stage.testSubagentAbove() })
  actions.push({ at: 0.25, run: () => stage.testSubagentAbove() })
  actions.push({ at: 0.45, run: () => stage.testSubagentAbove() })
}

if (params.has("bench")) {
  // Warm up, then measure the full 2D frame (film, fluid fog, puffs, beams,
  // sparks). The result is written into the hint line for --dump-dom.
  for (let index = 0; index < 30; index += 1) stage.render(index / 60, 1 / 60)
  const frames = 240
  const start = performance.now()
  for (let index = 0; index < frames; index += 1) {
    stage.render((30 + index) / 60, 1 / 60)
  }
  const ms = (performance.now() - start) / frames
  const label = `bench ${ms.toFixed(2)} ms/frame · build ${buildMs.toFixed(0)} ms`
  const hint = document.querySelector(".hint")
  if (hint) hint.textContent = label
  document.title = label
}

const freezeMs = Number(params.get("freeze") ?? 0)
if (Number.isFinite(freezeMs) && freezeMs > 0) {
  // Run the scene on a fixed clock, so a headless screenshot always catches
  // the exact frame instead of depending on load time and rAF scheduling.
  const frames = Math.max(1, Math.round((freezeMs / 1000) * 60))
  let nextAction = 0
  for (let index = 0; index < frames; index += 1) {
    const time = index / 60
    while (nextAction < actions.length && actions[nextAction].at <= time) {
      actions[nextAction].run()
      nextAction += 1
    }
    stage.render(time, 1 / 60)
  }
} else {
  frame = requestAnimationFrame(loop)
  for (const action of actions) {
    setTimeout(action.run, 80 + action.at * 1000)
  }
}

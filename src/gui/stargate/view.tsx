import { usePlugin } from "@opencode/plugin/gui"
import { Show, createEffect, createSignal, onCleanup, onMount } from "solid-js"
import {
  DEFAULT_CONFIG,
  assignConfig,
  normalizeConfig,
  snapshotConfig,
  type StargateConfig,
} from "../../config"
import { Stargate } from "../../rpc"
import { createStage, type Stage } from "./stage"

const CSS = `
.csg {
  position: relative;
  height: 100%;
  border: 0;
  border-radius: 0;
  overflow: hidden;
  background: var(--v2-background-bg-base, #02060d);
  user-select: none;
  -webkit-user-select: none;
}

.csg-canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.csg-fallback {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #5e83ad);
}

.csg-tests {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.csg-test {
  min-width: 24px;
  height: 21px;
  display: grid;
  place-items: center;
  padding: 0 5px;
  border-radius: 6px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.55));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csg-test--sub {
  font-size: 11px;
  letter-spacing: -0.02em;
  color: var(--v2-text-text-accent, #b9a6ee);
  border-color: var(--v2-border-border-strong, rgba(150, 130, 255, 0.32));
}

.csg-test--auto {
  min-width: 24px;
  font-size: 10px;
  letter-spacing: 0.02em;
}

.csg-test--on {
  border-color: var(--v2-border-border-strong, rgba(255, 176, 96, 0.62));
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csg-test--sub:hover {
  border-color: var(--v2-border-border-strong, rgba(180, 160, 255, 0.7));
  color: var(--v2-text-text-base, #efeaff);
}

.csg-test:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csg-test:active {
  transform: translateY(1px);
}

.csg-settings {
  position: absolute;
  top: 39px;
  left: 8px;
  right: auto;
  z-index: 2;
  width: min(236px, calc(100% - 16px));
  max-height: calc(100% - 47px);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.22));
  border-radius: 10px;
  background: var(--v2-background-bg-layer-01, rgba(2, 9, 18, 0.9));
  backdrop-filter: blur(9px);
  box-shadow: var(--v2-elevation-floating, 0 14px 34px rgba(0, 0, 0, 0.5));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 10px/1.25 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: default;
}

.csg-settings-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 7px;
  border-bottom: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.12));
}

.csg-settings-title {
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #6f9cc4);
}

.csg-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 5px 7px 0;
}

.csg-tab {
  padding: 2px 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--v2-text-text-faint, #5e83ad);
  font: inherit;
  font-size: 9px;
  cursor: pointer;
}

.csg-tab:hover {
  color: var(--v2-text-text-base, #eafaff);
  border-color: var(--v2-border-border-base, rgba(120, 200, 255, 0.24));
}

.csg-tab--on {
  color: var(--v2-text-text-base, #eafaff);
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.4));
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.75));
}

.csg-settings-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 7px 7px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.csg-row {
  display: grid;
  grid-template-columns: 62px minmax(0, 1fr) 27px;
  align-items: center;
  gap: 0 5px;
  min-height: 17px;
}

.csg-row-name {
  overflow: hidden;
  color: var(--v2-text-text-muted, #8db6da);
  font-size: 9px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.csg-row-value {
  color: var(--v2-text-text-faint, #5e83ad);
  font-size: 9px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.csg-range {
  grid-column: 2;
  width: 100%;
  height: 12px;
  margin: 0;
  accent-color: var(--v2-background-bg-accent, #58b8ff);
  cursor: pointer;
}

.csg-row--color {
  grid-template-columns: 1fr auto;
  min-height: 19px;
}

.csg-row--color .csg-row-name {
  font-size: 9px;
}

.csg-color {
  width: 34px;
  height: 16px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.28));
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
}

.csg-color::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.csg-color::-webkit-color-swatch {
  border: none;
  border-radius: 3px;
}

.csg-settings-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 7px;
  border-top: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.12));
  color: var(--v2-text-text-faint, #46688a);
  font-size: 8px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.csg-reset {
  padding: 2px 6px;
  border-radius: 5px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: inherit;
  font-size: 8px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.csg-reset:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}
`

const decimalsOf = (step: number) => {
  const text = String(step)
  const dot = text.indexOf(".")
  return dot < 0 ? 0 : text.length - dot - 1
}

/** A labelled slider with the live numeric value on the right. */
function Slider(props: {
  label: string
  value: number
  min: number
  max: number
  step: number
  hint?: string
  onChange: (value: number) => void
}) {
  const text = () => props.value.toFixed(decimalsOf(props.step))

  return (
    <label class="csg-row" title={props.hint}>
      <span class="csg-row-name">{props.label}</span>
      <span class="csg-row-value">{text()}</span>
      <input
        class="csg-range"
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onInput={(event) => props.onChange(Number(event.currentTarget.value))}
      />
    </label>
  )
}

/** A colour swatch that applies on every pick. */
function ColorField(props: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label class="csg-row csg-row--color">
      <span class="csg-row-name">{props.label}</span>
      <input
        class="csg-color"
        type="color"
        value={props.value}
        onInput={(event) => props.onChange(event.currentTarget.value)}
      />
    </label>
  )
}

/**
 * The stargate window: a Canvas 2D surface plus the handling around it
 * (pointer, resize, visibility). All rendering lives in `./stage`, and all
 * tunables come from `2d-stargate.config.json` through the server part.
 */
type SettingsTab = "film" | "field" | "fog" | "beam" | "motes" | "scene"

export function StargateView(props: {
  session?: () => string
  compact?: boolean
  settingsOpen?: () => boolean
}) {
  const ctx = usePlugin()
  const [failed, setFailed] = createSignal(false)
  const [tab, setTab] = createSignal<SettingsTab>("film")

  // The floating window owns the settings button and passes its state in, so
  // the panel opens from the same grouped tool cluster as drag and close.
  const settings = () => props.settingsOpen?.() ?? false
  const [config, setConfig] = createSignal<StargateConfig>(snapshotConfig(DEFAULT_CONFIG))

  let host: HTMLDivElement | undefined
  let canvas: HTMLCanvasElement | undefined
  let api: Stage | null = null

  // Auto test mode: periodically fires a random test beam so tuning can be
  // watched hands-free. It keeps running when the panel is closed, and stops
  // when the window unmounts or the button is pressed again.
  const [auto, setAuto] = createSignal(false)
  let autoTimer: ReturnType<typeof setTimeout> | undefined

  const fireRandomBeam = () => {
    const roll = Math.random()
    if (roll < 0.34) api?.testFromBelow()
    else if (roll < 0.68) api?.testFromAbove()
    else if (roll < 0.84) api?.testSubagentBelow()
    else api?.testSubagentAbove()
  }

  const scheduleAuto = () => {
    autoTimer = setTimeout(() => {
      autoTimer = undefined
      if (!auto()) return
      fireRandomBeam()
      scheduleAuto()
    }, 1100 + Math.random() * 1500)
  }

  const stopAuto = () => {
    if (autoTimer !== undefined) {
      clearTimeout(autoTimer)
      autoTimer = undefined
    }
  }

  const toggleAuto = () => {
    const next = !auto()
    setAuto(next)
    stopAuto()
    if (!next) return
    fireRandomBeam()
    scheduleAuto()
  }

  onCleanup(stopAuto)

  /**
   * Opening the settings panel shifts the fixed field to the right and scales
   * it down a little, so the part being tuned stays visible beside the panel.
   */
  const focusScale = 0.8
  const applyFocus = (stage: Stage | null, width = host?.clientWidth ?? 460) => {
    const open = settings()
    stage?.setFocus(open ? Math.min(112, width * 0.24) : 0, open ? focusScale : 1)
  }
  createEffect(() => applyFocus(api))
  // The scene keeps references into these sections, so live edits mutate this
  // object in place; the signal above only mirrors it for the UI.
  let live: StargateConfig = snapshotConfig(DEFAULT_CONFIG)
  let baseline: StargateConfig = snapshotConfig(DEFAULT_CONFIG)

  // Writes are debounced so dragging a slider does not hammer the disk; the
  // pending write is flushed when the panel goes away.
  let saveTimer: ReturnType<typeof setTimeout> | undefined
  let saveWarned = false

  const save = async () => {
    try {
      const saved = await ctx.client.rpc(Stargate).save({
        config: JSON.stringify(snapshotConfig(live)),
      })
      if (!saved) throw new Error("config not written")
      saveWarned = false
    } catch {
      if (saveWarned) return
      saveWarned = true
      try {
        ctx.toast.show({ title: "Не удалось сохранить настройки" })
      } catch {}
    }
  }

  const persist = () => {
    if (saveTimer !== undefined) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      saveTimer = undefined
      void save()
    }, 220)
  }

  const flush = () => {
    if (saveTimer === undefined) return
    clearTimeout(saveTimer)
    saveTimer = undefined
    void save()
  }

  const refresh = () => {
    setConfig(snapshotConfig(live))
    api?.apply(live)
    persist()
  }

  const tweak = (section: keyof StargateConfig, key: string, value: number | string) => {
    const target = live[section] as unknown as Record<string, unknown>
    target[key] = value
    refresh()
  }

  const reset = () => {
    assignConfig(live, baseline)
    refresh()
  }

  onMount(() => {
    if (!canvas || !host) return
    const panel = host
    const target = canvas
    const cleanups: (() => void)[] = []

    let stage: Stage | null = null
    let disposed = false
    let frame = 0
    let last = performance.now()
    let onScreen = true

    const stop = () => {
      if (frame === 0) return
      cancelAnimationFrame(frame)
      frame = 0
    }

    const boot = async () => {
      let cfg = DEFAULT_CONFIG
      try {
        cfg = normalizeConfig(JSON.parse(await ctx.client.rpc(Stargate).config({})))
      } catch {}
      if (disposed) return
      live = cfg
      baseline = snapshotConfig(cfg)
      setConfig(snapshotConfig(cfg))

      const created = createStage(target, cfg)
      if (!created) {
        setFailed(true)
        return
      }
      stage = created
      api = created
      applyFocus(created)

      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
      created.controls.driftEnabled = !reducedMotion

      const loop = (now: number) => {
        const delta = Math.min(0.05, (now - last) / 1000)
        last = now
        stage?.render(now / 1000, delta)
        frame = requestAnimationFrame(loop)
      }

      const start = () => {
        if (frame !== 0) return
        last = performance.now()
        frame = requestAnimationFrame(loop)
      }

      const resize = () => {
        const rect = panel.getBoundingClientRect()
        stage?.resize(rect.width, rect.height)
        applyFocus(stage, rect.width)
      }

      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(panel)
      resize()
      cleanups.push(() => resizeObserver.disconnect())

      const intersectionObserver = new IntersectionObserver((entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting)
        if (onScreen && !document.hidden) start()
        else stop()
      })
      intersectionObserver.observe(panel)
      cleanups.push(() => intersectionObserver.disconnect())

      const onVisibility = () => {
        if (document.hidden) stop()
        else if (onScreen) start()
      }
      document.addEventListener("visibilitychange", onVisibility)
      cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility))

      start()

      // A step starts: the context shoots up, then the fire answer charges and
      // strikes the disc. When the step ends (or the session goes idle), it
      // breaks through. Subagents get their own smaller beam pairs.
      const descendants = new Set<string>()
      let root = props.session?.()

      const seedTree = async () => {
        if (!root) return
        const target = root

        try {
          const sessions = await ctx.client.session.list({})
          if (root !== target) return
          const list = sessions.data as unknown as Array<{ id: string; parentID?: string }>
          const byId = new Map(list.map((info) => [info.id, info]))

          const belongs = (id: string) => {
            const seen = new Set<string>()
            let info = byId.get(id)
            while (info?.parentID && !seen.has(info.parentID)) {
              if (info.parentID === target) return true
              seen.add(info.parentID)
              info = byId.get(info.parentID)
            }
            return false
          }

          for (const info of list) if (belongs(info.id)) descendants.add(info.id)
        } catch {}
      }

      void seedTree()

      const steps = new AbortController()
      const stopSteps = () => steps.abort()
      ctx.signal.addEventListener("abort", stopSteps)

      const watchSteps = async () => {
        while (!steps.signal.aborted) {
          try {
            for await (const event of ctx.client.event.subscribe({
              types: [
                "session.created",
                "session.step.started",
                "session.step.ended",
                "session.step.failed",
                "session.idle",
              ],
              signal: steps.signal,
            })) {
              const currentRoot = props.session?.()
              if (currentRoot !== root) {
                root = currentRoot
                descendants.clear()
                void seedTree()
              }

              if (event.type === "session.created") {
                const parentID = event.data.parentID
                if (parentID && root && (parentID === root || descendants.has(parentID))) {
                  descendants.add(event.data.sessionID)
                }
                continue
              }

              if (!onScreen || document.hidden) continue
              if (!root) continue

              const sessionID = "sessionID" in event.data ? event.data.sessionID : undefined
              if (!sessionID) continue

              if (sessionID === root) {
                if (event.type === "session.step.started") created.launch()
                else created.beamPierce()
              } else if (descendants.has(sessionID)) {
                if (event.type === "session.step.started") created.subagentStarted(sessionID)
                else created.subagentEnded(sessionID)
              }
            }
          } catch {
            if (steps.signal.aborted) return
          }

          if (steps.signal.aborted) return
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }
      }

      void watchSteps()

      cleanups.push(() => {
        ctx.signal.removeEventListener("abort", stopSteps)
        steps.abort()
      })
    }

    void boot()

    // Persist the last slider position even if the panel closes mid-debounce.
    onCleanup(flush)

    onCleanup(() => {
      disposed = true
      api = null
      stop()
      for (const cleanup of cleanups.reverse()) cleanup()
      stage?.dispose()
    })
  })

  return (
    <div
      ref={host}
      class="csg"
      style={{
        "min-height": `${props.compact ? 0 : config().panel.minHeight}px`,
        background: `linear-gradient(180deg, var(--v2-background-bg-base, ${config().panel.background[0]}) 0%, var(--v2-background-bg-layer-01, ${config().panel.background[1]}) 60%, var(--v2-background-bg-deep, ${config().panel.background[2]}) 100%)`,
      }}
    >
      <style>{CSS}</style>
      <canvas ref={canvas} class="csg-canvas" />
      <Show when={settings()}>
        <div class="csg-settings">
          <div class="csg-settings-head">
            <span class="csg-settings-title">Настройки</span>
            <div class="csg-tests">
              <button
                type="button"
                class="csg-test"
                title="Тест: луч снизу"
                onClick={() => api?.testFromBelow()}
              >
                ↑
              </button>
              <button
                type="button"
                class="csg-test"
                title="Тест: луч сверху"
                onClick={() => api?.testFromAbove()}
              >
                ↓
              </button>
              <button
                type="button"
                class="csg-test csg-test--sub"
                title="Тест: сабагентный луч снизу · можно нажимать много раз"
                onClick={() => api?.testSubagentBelow()}
              >
                S↑
              </button>
              <button
                type="button"
                class="csg-test csg-test--sub"
                title="Тест: сабагентный луч сверху · можно нажимать много раз"
                onClick={() => api?.testSubagentAbove()}
              >
                S↓
              </button>
              <button
                type="button"
                class={`csg-test csg-test--auto${auto() ? " csg-test--on" : ""}`}
                title="A: периодически выпускать случайные лучи"
                aria-pressed={auto()}
                onClick={toggleAuto}
              >
                A
              </button>
            </div>
          </div>
          <div class="csg-tabs">
            <button
              type="button"
              class={`csg-tab${tab() === "film" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("film")}
            >
              Мембр.
            </button>
            <button
              type="button"
              class={`csg-tab${tab() === "field" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("field")}
            >
              Поле
            </button>
            <button
              type="button"
              class={`csg-tab${tab() === "fog" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("fog")}
            >
              Туман
            </button>
            <button
              type="button"
              class={`csg-tab${tab() === "beam" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("beam")}
            >
              Луч
            </button>
            <button
              type="button"
              class={`csg-tab${tab() === "motes" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("motes")}
            >
              Искры
            </button>
            <button
              type="button"
              class={`csg-tab${tab() === "scene" ? " csg-tab--on" : ""}`}
              onClick={() => setTab("scene")}
            >
              Сцена
            </button>
          </div>
          <div class="csg-settings-body">
            <Show when={tab() === "film"}>
              <Slider
                label="Свечение"
                value={config().film.opacity}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => tweak("film", "opacity", value)}
              />
              <Slider
                label="Размах"
                value={config().film.spread}
                min={0.5}
                max={10}
                step={0.1}
                onChange={(value) => tweak("film", "spread", value)}
              />
              <Slider
                label="Разрыв"
                value={config().film.tear}
                min={0.05}
                max={3}
                step={0.01}
                onChange={(value) => tweak("film", "tear", value)}
              />
              <ColorField
                label="Цвет"
                value={config().film.color}
                onChange={(value) => tweak("film", "color", value)}
              />
            </Show>

            <Show when={tab() === "field"}>
              <Slider
                label="Прогиб"
                value={config().field.wobble}
                min={0}
                max={0.3}
                step={0.005}
                onChange={(value) => tweak("field", "wobble", value)}
              />
              <Slider
                label="Радиус"
                value={config().field.radius}
                min={0.2}
                max={6}
                step={0.05}
                onChange={(value) => tweak("field", "radius", value)}
              />
              <Slider
                label="Память"
                value={config().field.memory}
                min={0.1}
                max={10}
                step={0.1}
                onChange={(value) => tweak("field", "memory", value)}
              />
            </Show>

            <Show when={tab() === "fog"}>
              <Slider
                label="Плотность"
                value={config().fog.density}
                min={0}
                max={2}
                step={0.01}
                onChange={(value) => tweak("fog", "density", value)}
              />
              <Slider
                label="Непрозр."
                value={config().fog.opacity}
                min={0}
                max={1}
                step={0.01}
                onChange={(value) => tweak("fog", "opacity", value)}
              />
              <ColorField
                label="Цвет"
                value={config().fog.color}
                onChange={(value) => tweak("fog", "color", value)}
              />
            </Show>

            <Show when={tab() === "beam"}>
              <Slider
                label="Заряд"
                value={config().beam.chargeTime}
                min={0.1}
                max={8}
                step={0.1}
                onChange={(value) => tweak("beam", "chargeTime", value)}
              />
              <Slider
                label="Толщина"
                value={config().beam.radius}
                min={0.01}
                max={1}
                step={0.005}
                onChange={(value) => tweak("beam", "radius", value)}
              />
              <Slider
                label="Вспышка"
                value={config().beam.impactSize}
                min={0.05}
                max={3}
                step={0.01}
                onChange={(value) => tweak("beam", "impactSize", value)}
              />
              <ColorField
                label="Цвет"
                value={config().beam.color}
                onChange={(value) => tweak("beam", "color", value)}
              />
            </Show>

            <Show when={tab() === "motes"}>
              <Slider
                label="Размер"
                value={config().motes.size}
                min={0.005}
                max={0.4}
                step={0.005}
                onChange={(value) => tweak("motes", "size", value)}
              />
              <Slider
                label="Жизнь"
                value={config().motes.life}
                min={0.15}
                max={5}
                step={0.05}
                onChange={(value) => tweak("motes", "life", value)}
              />
            </Show>

            <Show when={tab() === "scene"}>
              <Slider
                label="Субагенты"
                value={config().subagent.scale}
                min={0.1}
                max={1}
                step={0.01}
                onChange={(value) => tweak("subagent", "scale", value)}
              />
              <Slider
                label="Дрейф"
                value={config().camera.drift}
                min={0}
                max={0.5}
                step={0.005}
                onChange={(value) => tweak("camera", "drift", value)}
              />
            </Show>
          </div>
          <div class="csg-settings-foot">
            <span>В конфиг</span>
            <button type="button" class="csg-reset" onClick={reset}>
              Сброс
            </button>
          </div>
        </div>
      </Show>
      <Show when={failed()}>
        <div class="csg-fallback">Canvas 2D недоступен</div>
      </Show>
    </div>
  )
}

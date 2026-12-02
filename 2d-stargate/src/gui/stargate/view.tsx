import { usePlugin } from "@opencode/plugin/gui"
import { Show, createSignal, onCleanup, onMount, type JSX } from "solid-js"
import { Portal } from "solid-js/web"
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

.csgm-layer {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: grid;
  place-items: center;
  padding: 24px;
}

.csgm-backdrop {
  position: absolute;
  inset: 0;
  background: color-mix(in oklch, var(--v2-background-bg-base, #02060d) 18%, transparent);
}

.csgm {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(760px, calc(100vw - 48px));
  max-height: min(860px, calc(100vh - 40px));
  overflow: hidden;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.24));
  border-radius: 14px;
  background: var(--v2-background-bg-layer-01, rgba(4, 10, 18, 0.98));
  box-shadow: var(--v2-elevation-floating, 0 24px 80px rgba(0, 0, 0, 0.65));
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 11px/1.35 ui-monospace, SFMono-Regular, Menlo, monospace;
}

.csgm-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-tests {
  margin-left: auto;
}

.csgm-close {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 7px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: 15px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csgm-close:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-body {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 30px;
  padding: 14px 16px 16px;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.csgm-body::-webkit-scrollbar {
  width: 10px;
}

.csgm-body::-webkit-scrollbar-track {
  background: transparent;
}

.csgm-body::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 20%, transparent);
  background-clip: content-box;
}

.csgm-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.csgm-sec {
  break-inside: avoid;
  margin: 0 0 16px;
}

.csgm-sec h3 {
  margin: 0 0 6px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--v2-border-border-muted, rgba(120, 200, 255, 0.1));
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v2-text-text-faint, #6f9cc4);
}

.csgm-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.14));
}

.csgm-note {
  flex: 1;
  min-width: 0;
  font-size: 9px;
  color: var(--v2-text-text-faint, #46688a);
}

.csgm-btn {
  padding: 4px 10px;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.26));
  border-radius: 6px;
  background: transparent;
  color: var(--v2-text-text-muted, #9fc9ee);
  font: inherit;
  font-size: 10px;
  cursor: pointer;
}

.csgm-btn:hover {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.6));
  color: var(--v2-text-text-base, #eafaff);
}

.csgm-btn--primary {
  border-color: var(--v2-border-border-strong, rgba(150, 220, 255, 0.4));
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.75));
  color: var(--v2-text-text-base, #eafaff);
}

.srow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1px 10px;
  padding: 3px 0;
}

.srow-name {
  min-width: 0;
  overflow: hidden;
  font-size: 10px;
  color: var(--v2-text-text-muted, #8db6da);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.srow-value {
  font-size: 10px;
  color: var(--v2-text-text-faint, #5e83ad);
  font-variant-numeric: tabular-nums;
}

.srow-range {
  grid-column: 1 / -1;
  width: 100%;
  height: 12px;
  margin: 1px 0 0;
  background: transparent;
  cursor: pointer;
  -webkit-appearance: none;
  appearance: none;
}

.srow-range::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 18%, transparent);
}

.srow-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 11px;
  height: 11px;
  margin-top: -4px;
  border: 0;
  border-radius: 50%;
  background: var(--v2-text-text-base, #eafaff);
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--v2-background-bg-layer-01, #000) 70%, transparent);
}

.srow-range:hover::-webkit-slider-thumb {
  background: var(--v2-text-text-accent, #7fdcff);
}

.srow-range:focus-visible {
  border-radius: 999px;
  outline: 1px solid var(--v2-border-border-focus, #4d8dff);
  outline-offset: 2px;
}

.srow--color {
  grid-template-columns: minmax(0, 1fr) auto;
  padding: 4px 0;
}

.scolor {
  width: 44px;
  height: 22px;
  padding: 0;
  border: 1px solid var(--v2-border-border-base, rgba(120, 200, 255, 0.28));
  border-radius: 5px;
  background: transparent;
  cursor: pointer;
}

.scolor::-webkit-color-swatch-wrapper {
  padding: 2px;
}

.scolor::-webkit-color-swatch {
  border: none;
  border-radius: 3px;
}

@media (max-width: 900px) {
  .csgm-layer {
    padding: 12px;
  }

  .csgm {
    width: calc(100vw - 24px);
    max-height: calc(100vh - 24px);
  }

  .csgm-body {
    grid-template-columns: 1fr;
  }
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
  value: () => number
  min: number
  max: number
  step: number
  hint?: string
  onChange: (value: number) => void
}) {
  const text = () => props.value().toFixed(decimalsOf(props.step))

  return (
    <label class="srow" title={props.hint}>
      <span class="srow-name">{props.label}</span>
      <span class="srow-value">{text()}</span>
      <input
        class="srow-range"
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value()}
        onInput={(event) => props.onChange(Number(event.currentTarget.value))}
      />
    </label>
  )
}

/** A colour swatch that applies on every pick. */
function ColorField(props: { label: string; value: () => string; onChange: (value: string) => void }) {
  return (
    <label class="srow srow--color">
      <span class="srow-name">{props.label}</span>
      <input
        class="scolor"
        type="color"
        value={props.value()}
        onInput={(event) => props.onChange(event.currentTarget.value)}
      />
    </label>
  )
}

/** One titled block of controls in the settings window. */
function Section(props: { title: string; children: JSX.Element }) {
  return (
    <section class="csgm-sec">
      <h3>{props.title}</h3>
      {props.children}
    </section>
  )
}

/**
 * The stargate window: a Canvas 2D surface plus the handling around it
 * (pointer, resize, visibility). All rendering lives in `./stage`, and all
 * tunables come from `2d-stargate.config.json` through the server part.
 */
export function StargateView(props: {
  session?: () => string
  compact?: boolean
  settingsOpen?: () => boolean
  onCloseSettings?: () => void
}) {
  const ctx = usePlugin()
  const [failed, setFailed] = createSignal(false)

  // The floating window owns the settings button and passes its state in.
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

  const closeSettings = () => props.onCloseSettings?.()

  const readNumber = (section: keyof StargateConfig, key: string) =>
    (config()[section] as unknown as Record<string, number>)[key]

  const readColor = (section: keyof StargateConfig, key: string) =>
    (config()[section] as unknown as Record<string, string>)[key]

  const num = (
    section: keyof StargateConfig,
    key: string,
    label: string,
    min: number,
    max: number,
    step: number,
  ) => (
    <Slider
      label={label}
      value={() => readNumber(section, key)}
      min={min}
      max={max}
      step={step}
      onChange={(value) => tweak(section, key, value)}
    />
  )

  const clr = (section: keyof StargateConfig, key: string, label: string) => (
    <ColorField
      label={label}
      value={() => readColor(section, key)}
      onChange={(value) => tweak(section, key, value)}
    />
  )

  onMount(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !settings()) return
      event.preventDefault()
      closeSettings()
    }
    window.addEventListener("keydown", onKey, true)
    onCleanup(() => window.removeEventListener("keydown", onKey, true))
  })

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
    let stream: AbortController | null = null
    let resumeAt = 0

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
        if (document.hidden) {
          // Drop the live stream while the window is hidden. Otherwise the
          // desktop event source keeps queueing steps and every queued start
          // would fire at once when the window comes back.
          stream?.abort()
          stop()
          return
        }
        // Ignore the tail of the backlog for a moment after restoring.
        resumeAt = Date.now() + 800
        if (onScreen) start()
      }
      document.addEventListener("visibilitychange", onVisibility)
      cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility))

      start()

      // A step starts: the context shoots up, then the fire answer charges and
      // strikes the disc. When the step ends it breaks through. Every top-level
      // session gets its own full-size pair, so two chats streaming at the same
      // time leave two independent big beams; subagents get smaller pairs.
      const parentOf = new Map<string, string | undefined>()

      const seedTree = async () => {
        try {
          const sessions = await ctx.client.session.list({})
          const list = sessions.data as unknown as Array<{ id: string; parentID?: string }>
          for (const info of list) parentOf.set(info.id, info.parentID)
        } catch {}
      }

      void seedTree()

      let stopped = false
      const stopSteps = () => {
        stopped = true
        stream?.abort()
      }
      ctx.signal.addEventListener("abort", stopSteps)

      // The desktop event stream can stop delivering while the connection stays
      // open (more likely with several chats). Abort and resubscribe after a
      // quiet period so beams recover without reloading the plugin.
      const lastStart = new Map<string, number>()
      const lastEnd = new Map<string, number>()
      const edge = (marks: Map<string, number>, id: string, gap = 250) => {
        const now = performance.now()
        if (now - (marks.get(id) ?? 0) < gap) return false
        marks.set(id, now)
        return true
      }

      const watchSteps = async () => {
        while (!stopped) {
          if (document.hidden) {
            await new Promise((resolve) => setTimeout(resolve, 500))
            continue
          }

          const controller = new AbortController()
          stream = controller
          let idle: ReturnType<typeof setTimeout> | undefined
          const arm = () => {
            if (idle !== undefined) clearTimeout(idle)
            idle = setTimeout(() => controller.abort(), 30_000)
          }
          let delay = 300
          try {
            arm()
            for await (const event of ctx.client.event.subscribe({
              signal: controller.signal,
            })) {
              arm()

              if (event.type === "session.created") {
                parentOf.set(event.data.sessionID, event.data.parentID)
                continue
              }

              const starts =
                event.type === "session.step.started" ||
                event.type === "session.execution.started"
              const ends =
                event.type === "session.step.ended" ||
                event.type === "session.step.failed" ||
                event.type === "session.execution.succeeded" ||
                event.type === "session.execution.failed" ||
                event.type === "session.execution.interrupted"
              // The stream is unfiltered: ignore token and reasoning deltas
              // before they reach the per-session bookkeeping.
              if (!starts && !ends) continue

              // A minimized window can stop the render loop while the event
              // source keeps delivering. Discard events from that gap instead
              // of replaying them as one burst when the window returns.
              const eventCreated = (event as { created?: number }).created
              if (typeof eventCreated === "number" && Date.now() - eventCreated > 2_500) continue
              if (Date.now() < resumeAt) continue
              if (!onScreen || document.hidden) continue
              if (performance.now() - last > 750) continue

              const sessionID = "sessionID" in event.data ? event.data.sessionID : undefined
              if (!sessionID) continue

              // A session with a parent is a subagent and uses the smaller
              // pair. Everything else is a top-level chat with its own big
              // pair, keyed by the session that actually emitted the event.
              const parent = parentOf.get(sessionID)
              if (parent) {
                if (starts && edge(lastStart, sessionID, 1200)) created.subagentStarted(sessionID)
                else if (ends && edge(lastEnd, sessionID)) created.subagentEnded(sessionID)
              } else {
                if (starts && edge(lastStart, sessionID, 1200)) created.sessionStarted(sessionID)
                else if (ends && edge(lastEnd, sessionID)) created.sessionEnded(sessionID)
              }
            }
          } catch {
            // The stream can reject on reconnect; retry below.
            delay = controller.signal.aborted ? 300 : 2000
          } finally {
            if (idle !== undefined) clearTimeout(idle)
            if (stream === controller) stream = null
          }

          if (stopped) return
          await new Promise((resolve) => setTimeout(resolve, delay))
        }
      }

      void watchSteps()

      cleanups.push(() => {
        ctx.signal.removeEventListener("abort", stopSteps)
        stopSteps()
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
        <Portal mount={document.body}>
          <div class="csgm-layer">
            <div class="csgm-backdrop" onClick={closeSettings} />
            <div class="csgm" role="dialog" aria-modal="true" aria-label="Настройки Stargate">
              <div class="csgm-head">
                <span class="csgm-title">Настройки Stargate</span>
                <div class="csg-tests csgm-tests">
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
                    title="Периодически выпускать случайные лучи"
                    aria-pressed={auto()}
                    onClick={toggleAuto}
                  >
                    A
                  </button>
                </div>
                <button type="button" class="csgm-close" title="Закрыть" onClick={closeSettings}>
                  ×
                </button>
              </div>

              <div class="csgm-body">
                <div class="csgm-col">
                  <Section title="Мембрана">
                    {num("film", "opacity", "Свечение", 0, 1, 0.01)}
                    {num("film", "spread", "Размах", 0.5, 10, 0.1)}
                    {num("film", "tear", "Разрыв", 0.05, 3, 0.01)}
                    {num("film", "tearLife", "Заживление, с", 0.2, 6, 0.1)}
                    {clr("film", "color", "Цвет")}
                  </Section>

                  <Section title="Поле">
                    {num("field", "wobble", "Прогиб", 0, 0.3, 0.005)}
                    {num("field", "radius", "Радиус", 0.2, 6, 0.05)}
                    {num("field", "speed", "Скорость", 1, 200, 1)}
                    {num("field", "damping", "Затухание", 0.1, 30, 0.1)}
                    {num("field", "memory", "Память", 0.1, 10, 0.1)}
                  </Section>

                  <Section title="Туман">
                    {num("fog", "density", "Плотность", 0, 2, 0.01)}
                    {num("fog", "opacity", "Непрозрачность", 0, 1, 0.01)}
                    {num("fog", "life", "Жизнь, с", 0.3, 8, 0.1)}
                    {num("fog", "gather", "Притяжение", 0, 2, 0.05)}
                    {num("fog", "hold", "Удержание", 0, 1, 0.01)}
                    {num("fog", "scale", "Масштаб", 0.2, 8, 0.05)}
                    {num("fog", "layers", "Слои", 1, 4, 1)}
                    {num("fog", "thickness", "Толщина", 0, 1.5, 0.01)}
                    {num("fog", "thicken", "Сгущение", 0, 3, 0.05)}
                    {num("fog", "relax", "Релаксация", 0.05, 3, 0.05)}
                    {num("fog", "damp", "Затухание", 0.5, 12, 0.1)}
                    {num("fog", "puffs", "Клубы", 0, 80, 1)}
                    {clr("fog", "color", "Цвет")}
                  </Section>

                  <Section title="Искры">
                    {num("motes", "size", "Размер", 0.005, 0.4, 0.005)}
                    {num("motes", "life", "Жизнь, с", 0.15, 5, 0.05)}
                    {num("motes", "burst", "Количество", 0, 400, 1)}
                    {num("motes", "speed", "Скорость", 0, 8, 0.05)}
                    {num("motes", "spread", "Разброс", 0, 3, 0.05)}
                    {num("motes", "drag", "Торможение", 0, 12, 0.1)}
                    {num("motes", "rise", "Подъём", -3, 6, 0.05)}
                    {num("motes", "wake", "След", 0, 400, 1)}
                  </Section>

                  <Section title="Камера">
                    {num("camera", "zoom", "Зум", 0.2, 4, 0.01)}
                    {num("camera", "minZoom", "Мин. зум", 0.2, 4, 0.01)}
                    {num("camera", "maxZoom", "Макс. зум", 0.3, 6, 0.01)}
                    {num("camera", "drift", "Дрейф", 0, 1.5, 0.01)}
                    {num("camera", "driftSpeed", "Скорость дрейфа", 0, 4, 0.01)}
                  </Section>
                </div>

                <div class="csgm-col">
                  <Section title="Луч">
                    {clr("beam", "color", "Цвет")}
                    {clr("beam", "coreColor", "Ядро")}
                    {num("beam", "radius", "Толщина", 0.01, 1, 0.005)}
                    {num("beam", "coreRadius", "Ядро, толщина", 0.004, 1, 0.002)}
                    {num("beam", "length", "Длина", 0.5, 12, 0.1)}
                    {num("beam", "chargeTime", "Заряд, с", 0.1, 8, 0.1)}
                    {num("beam", "descendTime", "Спуск, с", 0.05, 5, 0.05)}
                    {num("beam", "pierceTime", "Пробитие, с", 0.05, 5, 0.05)}
                    {num("beam", "fadeTime", "Затухание, с", 0.05, 5, 0.05)}
                    {num("beam", "impactKick", "Толчок", 0, 0.4, 0.005)}
                    {num("beam", "falloff", "Фокус свечения", 0.1, 6, 0.05)}
                    {clr("beam", "impactColor", "Цвет вспышки")}
                    {num("beam", "impactSize", "Размер вспышки", 0.05, 3, 0.01)}
                    {num("beam", "impactOpacity", "Яркость вспышки", 0, 1, 0.01)}
                    {num("beam", "impactRadiusMin", "Радиус мин.", 0, 8, 0.05)}
                    {num("beam", "impactRadiusMax", "Радиус макс.", 0, 8, 0.05)}
                  </Section>

                  <Section title="Запуск">
                    {clr("launch", "color", "Цвет")}
                    {clr("launch", "coreColor", "Ядро")}
                    {num("launch", "radius", "Толщина", 0.01, 1, 0.005)}
                    {num("launch", "coreRadius", "Ядро, толщина", 0.004, 1, 0.002)}
                    {num("launch", "length", "Длина", 0.5, 12, 0.1)}
                    {num("launch", "riseTime", "Подъём, с", 0.05, 5, 0.05)}
                    {num("launch", "fadeTime", "Затухание, с", 0.05, 5, 0.05)}
                    {num("launch", "falloff", "Фокус свечения", 0.1, 6, 0.05)}
                    {num("launch", "radiusMin", "Радиус мин.", 0, 8, 0.05)}
                    {num("launch", "radiusMax", "Радиус макс.", 0, 8, 0.05)}
                  </Section>

                  <Section title="Суб-агенты">
                    {num("subagent", "scale", "Масштаб", 0.1, 1, 0.01)}
                    {num("subagent", "max", "Максимум", 1, 12, 1)}
                  </Section>

                  <Section title="Окно">
                    {num("window", "minHeight", "Мин. высота", 100, 1400, 1)}
                  </Section>
                </div>
              </div>

              <div class="csgm-foot">
                <span class="csgm-note">Изменения сохраняются в 2d-stargate.config.json</span>
                <button type="button" class="csgm-btn" onClick={reset}>
                  Сбросить
                </button>
                <button type="button" class="csgm-btn csgm-btn--primary" onClick={closeSettings}>
                  Готово
                </button>
              </div>
            </div>
          </div>
        </Portal>
      </Show>
      <Show when={failed()}>
        <div class="csg-fallback">Canvas 2D недоступен</div>
      </Show>
    </div>
  )
}

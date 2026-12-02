import { Command, Plugin } from "@opencode/plugin/gui"

/**
 * Compact OpenCode Go allowance in the desktop sidebar.
 *
 * OpenCode Desktop has no plugin slot inside the navigation sidebar, so the
 * widget mounts itself just above the "New session" row and keeps itself there
 * with a MutationObserver while the app re-renders. The Stargate plugin docks
 * below it and reserves its own height, so both sit above the new-session
 * button and the session list flows underneath.
 */

interface Meter {
  readonly percent: number
  readonly limited: boolean
  /** Milliseconds since the Unix epoch. */
  readonly resetsAt: number
}

interface LimitsData {
  readonly workspace: {
    readonly id: string
    readonly name?: string
    readonly usageURL: string
  }
  readonly go?: {
    readonly rolling: Meter
    readonly weekly: Meter
    readonly monthly: Meter
  }
}

type MeterKey = "rolling" | "weekly" | "monthly"

const POLL_MS = 30_000
const ANCHORS = ['[data-action="vertical-tabs-new-session"]', '[data-action="mobile-tabs-new-session"]']

const STYLE = `
:host { display: block; margin: 4px 0 1px; }
* { box-sizing: border-box; }
.root {
  display: block;
  width: 100%;
  margin: 0;
  padding: 5px 6px 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--v2-text-text-faint, #8a8a8a);
  font-family: inherit;
  font-size: 9.5px;
  line-height: 1.2;
  text-align: start;
  cursor: pointer;
  user-select: none;
  transition: background-color .15s ease;
}
.root:hover { background: color-mix(in oklch, var(--v2-text-text-base, #888) 3%, transparent); }
.root:focus-visible { outline: 1px solid var(--v2-border-border-focus, #4d8dff); outline-offset: -1px; }
.head { margin-bottom: 3px; }
.brand {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .01em;
  color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 90%, transparent);
  white-space: nowrap;
}
.rows { display: flex; flex-direction: column; gap: 0; }
.row { display: grid; grid-template-columns: 25px minmax(0, 1fr) 28px; align-items: center; gap: 6px; padding: 2px 0; }
.label {
  font-size: 9.5px;
  color: var(--v2-text-text-faint, #8a8a8a);
  white-space: nowrap;
}
.bar {
  position: relative;
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 14%, transparent);
}
.fill {
  display: block;
  width: 0%;
  height: 100%;
  border-radius: 999px;
  background: color-mix(in oklch, var(--v2-text-text-base, #888) 62%, transparent);
  transition: width .45s cubic-bezier(.2,.7,.3,1), background-color .25s ease;
}
.pct {
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
  text-align: end;
  color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 88%, transparent);
}
.row[data-state="warn"] .fill { background: color-mix(in oklch, var(--v2-state-fg-warning, #e0a200) 80%, transparent); }
.row[data-state="danger"] .fill { background: var(--v2-state-fg-danger, #e5484d); }
.row[data-state="danger"] .pct { color: var(--v2-state-fg-danger, #e5484d); }
.msg { display: none; padding: 1px 0; font-size: 9.5px; color: color-mix(in oklch, var(--v2-text-text-faint, #8a8a8a) 80%, transparent); }
.root[data-empty] .rows { display: none; }
.root[data-empty] .msg { display: block; }
@media (prefers-reduced-motion: reduce) { .fill { transition: none; } }
`

function shortDuration(ms: number, ru: boolean): string {
  if (!Number.isFinite(ms) || ms <= 0) return ru ? "сейчас" : "now"
  const totalMinutes = Math.floor(ms / 60_000)
  const days = Math.floor(totalMinutes / 1440)
  const hours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60
  if (days > 0) return ru ? `${days} д ${hours} ч` : `${days}d ${hours}h`
  if (hours > 0) return ru ? `${hours} ч ${minutes} мин` : `${hours}h ${minutes}m`
  return ru ? `${minutes} мин` : `${minutes}m`
}

function stateOf(meter: Meter): "ok" | "warn" | "danger" {
  if (meter.limited || meter.percent >= 95) return "danger"
  if (meter.percent >= 75) return "warn"
  return "ok"
}

export default Plugin.define({
  setup(ctx) {
    if (typeof document === "undefined") return

    const host = document.createElement("div")
    host.dataset.goLimits = "sidebar"
    const shadow = host.attachShadow({ mode: "open" })
    shadow.innerHTML = `
      <style>${STYLE}</style>
      <div class="root" part="root" role="button" tabindex="0">
        <div class="head"><span class="brand">OpenCode Go</span></div>
        <div class="rows">
          <div class="row" data-key="rolling"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
          <div class="row" data-key="weekly"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
          <div class="row" data-key="monthly"><span class="label"></span><span class="bar"><span class="fill"></span></span><span class="pct">—</span></div>
        </div>
        <div class="msg"></div>
      </div>
    `

    const root = shadow.querySelector<HTMLElement>(".root")!
    const msg = shadow.querySelector<HTMLElement>(".msg")!
    const rows = new Map<MeterKey, { row: HTMLElement; label: HTMLElement; fill: HTMLElement; pct: HTMLElement }>()
    for (const key of ["rolling", "weekly", "monthly"] as const) {
      const row = shadow.querySelector<HTMLElement>(`.row[data-key="${key}"]`)!
      rows.set(key, {
        row,
        label: row.querySelector<HTMLElement>(".label")!,
        fill: row.querySelector<HTMLElement>(".fill")!,
        pct: row.querySelector<HTMLElement>(".pct")!,
      })
    }

    let data: LimitsData | null = null
    let failed = false
    let disposed = false
    let timer: number | undefined
    let frame: number | undefined

    const ru = () => ctx.locale.locale().toLowerCase().startsWith("ru")

    const labels = (): Record<MeterKey, string> =>
      ru()
        ? { rolling: "5ч", weekly: "Нед", monthly: "Мес" }
        : { rolling: "5h", weekly: "Week", monthly: "Month" }

    const titles = (): Record<MeterKey, string> =>
      ru()
        ? { rolling: "5-часовой лимит", weekly: "Недельный лимит", monthly: "Месячный лимит" }
        : { rolling: "5-hour limit", weekly: "Weekly limit", monthly: "Monthly limit" }

    function render() {
      const localized = labels()
      const named = titles()
      const go = data?.go

      if (!go) {
        root.dataset.empty = ""
        msg.textContent = failed
          ? ru()
            ? "Не удалось получить лимиты"
            : "Could not load limits"
          : ru()
            ? "Лимиты Go недоступны"
            : "Go limits unavailable"
        root.setAttribute("aria-label", msg.textContent ?? "")
        root.title = msg.textContent ?? ""
        return
      }

      delete root.dataset.empty
      msg.textContent = ""

      for (const key of ["rolling", "weekly", "monthly"] as const) {
        const meter = go[key]
        const view = rows.get(key)!
        const percent = Math.max(0, Math.min(100, meter.percent))
        const rounded = Math.round(percent)
        const state = stateOf(meter)
        const reset = shortDuration(meter.resetsAt - Date.now(), ru())

        view.label.textContent = localized[key]
        view.fill.style.width = `${percent}%`
        view.row.dataset.state = state
        view.pct.textContent = meter.limited ? (ru() ? "лимит" : "max") : `${rounded}%`
        view.row.title = ru()
          ? `${named[key]}: ${rounded}% · сброс через ${reset}`
          : `${named[key]}: ${rounded}% · resets in ${reset}`
        view.row.setAttribute(
          "aria-label",
          ru()
            ? `${named[key]}: использовано ${rounded} процентов, сброс через ${reset}`
            : `${named[key]}: ${rounded} percent used, resets in ${reset}`,
        )
      }

      const summary = (["rolling", "weekly", "monthly"] as const)
        .map((key) => `${localized[key]} ${Math.round(go[key].percent)}%`)
        .join(" · ")
      const workspace = data?.workspace.name ? `${data.workspace.name} · ` : ""
      root.setAttribute("aria-label", summary)
      root.title = data?.workspace.usageURL
        ? ru()
          ? `${workspace}Лимиты OpenCode Go. Нажмите, чтобы открыть Console.`
          : `${workspace}OpenCode Go limits. Click to open Console.`
        : "OpenCode Go"
    }

    function activeServer() {
      const ids = ctx.servers.list()
      for (const id of ids) {
        const server = ctx.servers.get(id)
        if (server?.builtin && server.connected) return server
      }
      for (const id of ids) {
        const server = ctx.servers.get(id)
        if (server?.connected && server.local) return server
      }
      return undefined
    }

    async function refresh() {
      const server = activeServer()
      if (!server) return
      const directory = ctx.sessions.current()?.location?.directory
      try {
        const result = await server.client.experimental.usage.limits(
          directory ? { location: { directory } } : undefined,
        )
        if (disposed) return
        data = (result.data as LimitsData | null) ?? null
        failed = false
        render()
      } catch {
        if (disposed) return
        failed = true
        render()
      }
    }

    function openConsole() {
      const url = data?.workspace.usageURL
      if (url) ctx.system.openExternal(url)
      else void refresh()
    }

    function mount() {
      if (disposed) return
      for (const selector of ANCHORS) {
        const anchor = document.querySelector<HTMLElement>(selector)
        if (!anchor?.parentElement) continue
        if (host.nextElementSibling !== anchor) anchor.before(host)
        return
      }
      if (host.isConnected) host.remove()
    }

    const schedule = () => {
      if (disposed || frame !== undefined) return
      frame = requestAnimationFrame(() => {
        frame = undefined
        mount()
      })
    }

    const anchored = () =>
      host.isConnected && !!host.nextElementSibling?.matches(ANCHORS.join(","))

    const observer = new MutationObserver(() => {
      if (!anchored()) schedule()
    })
    observer.observe(document.body, { childList: true, subtree: true })
    document.addEventListener("visibilitychange", onVisible)
    root.addEventListener("click", openConsole)
    root.addEventListener("keydown", onKeyDown)
    window.addEventListener("focus", onFocus)

    function onVisible() {
      if (document.visibilityState === "visible") void refresh()
    }
    function onFocus() {
      void refresh()
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" && event.key !== " ") return
      event.preventDefault()
      openConsole()
    }

    mount()
    render()
    void refresh()

    timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh()
    }, POLL_MS)

    ctx.add(Command, () => ({
      id: "refresh",
      title: ru() ? "OpenCode Go: обновить лимиты" : "OpenCode Go: refresh limits",
      keywords: "go limits usage quota subscription",
      group: "OpenCode Go",
      run: () => refresh(),
    }))

    ctx.add(Command, () => ({
      id: "console",
      title: ru() ? "OpenCode Go: открыть Console" : "OpenCode Go: open Console",
      keywords: "go usage console billing",
      group: "OpenCode Go",
      run: () => openConsole(),
    }))

    return () => {
      disposed = true
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisible)
      window.removeEventListener("focus", onFocus)
      if (timer !== undefined) window.clearInterval(timer)
      if (frame !== undefined) cancelAnimationFrame(frame)
      host.remove()
    }
  },
})

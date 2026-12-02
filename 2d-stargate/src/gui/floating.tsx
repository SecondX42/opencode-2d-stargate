import { usePlugin } from "@opencode/plugin/gui"
import { Show, createEffect, createSignal, onCleanup, onMount } from "solid-js"
import { Portal } from "solid-js/web"
import { DEFAULT_CONFIG, normalizeConfig } from "../config"
import { Stargate } from "../rpc"
import { StargateView } from "./stargate/view"

/** The floating window starts as a compact 460×300 minimap. */
const WIDTH = 460
const HEIGHT = 300
const MARGIN = 16
const STORAGE_KEY = "2d-stargate:floating-position"
const SIZE_KEY = "2d-stargate:floating-size"
const OPEN_KEY = "2d-stargate:open"
const LIMITS_SELECTOR = '[data-go-limits="sidebar"]'
const DOCK_GAP = 12

type Position = { x: number; y: number }
type Size = { w: number; h: number }
type DockBox = { left: number; top: number; width: number }

const readOpen = (): boolean => {
  try {
    const raw = localStorage.getItem(OPEN_KEY)
    return raw === null ? true : raw === "1"
  } catch {
    return true
  }
}

const [open, setOpen] = createSignal(readOpen())

/** Shared with the command and menu item; restored from the last window state. */
export const floatingOpen = open
export const setFloatingOpen = (value: boolean) => {
  setOpen(value)
  try {
    localStorage.setItem(OPEN_KEY, value ? "1" : "0")
  } catch {}
}

/** Geometry of the OpenCode Go limits widget, or null while it is not in the sidebar. */
const limitsBox = (): DockBox | null => {
  const element = document.querySelector<HTMLElement>(LIMITS_SELECTOR)
  if (!element) return null
  const rect = element.getBoundingClientRect()
  if (rect.width < 80 || rect.height <= 0) return null
  return {
    left: Math.round(rect.left),
    top: Math.round(rect.bottom + DOCK_GAP),
    width: Math.round(rect.width),
  }
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const readPosition = (): Position | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Position>
    if (typeof parsed.x !== "number" || typeof parsed.y !== "number") return null
    if (!Number.isFinite(parsed.x) || !Number.isFinite(parsed.y)) return null
    return { x: parsed.x, y: parsed.y }
  } catch {
    return null
  }
}

const clampSize = (size: Size, min: Size): Size => {
  const availableW = Math.max(100, window.innerWidth - MARGIN * 2)
  const availableH = Math.max(100, window.innerHeight - MARGIN * 2)
  const minW = Math.min(min.w, availableW)
  const minH = Math.min(min.h, availableH)
  return {
    w: clamp(Math.round(size.w), minW, availableW),
    h: clamp(Math.round(size.h), minH, availableH),
  }
}

/**
 * The absolute floor applied before the config loads. The configured minimum in
 * `window.minWidth` / `window.minHeight` may be larger or smaller, so restoring
 * must not clamp against the defaults: a size below the default would be
 * destroyed before the real limit is known.
 */
const SIZE_FLOOR: Size = { w: 160, h: 100 }

const readSize = (): Size | null => {
  try {
    const raw = localStorage.getItem(SIZE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Size>
    if (typeof parsed.w !== "number" || typeof parsed.h !== "number") return null
    if (!Number.isFinite(parsed.w) || !Number.isFinite(parsed.h)) return null
    return clampSize({ w: parsed.w, h: parsed.h }, SIZE_FLOOR)
  } catch {
    return null
  }
}

const saveSize = (size: Size) => {
  try {
    localStorage.setItem(SIZE_KEY, JSON.stringify(size))
  } catch {}
}

const defaultPosition = (width = WIDTH, height = HEIGHT): Position => ({
  x: Math.max(MARGIN, window.innerWidth - width - MARGIN),
  y: Math.max(MARGIN, window.innerHeight - height - MARGIN),
})

const fit = (position: Position, width = WIDTH, height = HEIGHT): Position => ({
  x: clamp(position.x, MARGIN, Math.max(MARGIN, window.innerWidth - width - MARGIN)),
  y: clamp(position.y, MARGIN, Math.max(MARGIN, window.innerHeight - height - MARGIN)),
})

const CSS = `
.csf {
  position: fixed;
  /*
   * OpenCode Desktop layers: titlebar drag 40, dialogs/popovers 50, menus 60,
   * context menus 100, tooltips 1000. Stay above the app content and the
   * titlebar but below every overlay, so context menus and dialogs are never
   * covered by the stargate window.
   */
  z-index: 49;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: var(--v2-background-bg-base, #02060d);
  box-shadow: var(--v2-elevation-floating, 0 18px 48px rgba(0, 0, 0, 0.62));
  color: var(--v2-text-text-base, #9fc9ee);
  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
  pointer-events: auto;
}

.csf,
.csf * {
  box-sizing: border-box;
  /* Over the app's titlebar the OS drag region would otherwise swallow clicks. */
  -webkit-app-region: no-drag;
}

.csf-body {
  position: absolute;
  inset: 0;
}

.csf-tools {
  position: absolute;
  top: 7px;
  left: 7px;
  z-index: 4;
  display: flex;
  gap: 4px;
  opacity: 0.32;
  transition: opacity 0.14s ease;
}

.csf:hover .csf-tools,
.csf:focus-within .csf-tools {
  opacity: 1;
}

.csf-tool {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: var(--v2-background-bg-layer-02, rgba(3, 12, 24, 0.62));
  color: var(--v2-text-text-muted, #9fc9ee);
  box-shadow: var(--v2-elevation-raised, 0 1px 2px rgba(0, 0, 0, 0.3));
  font: 14px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  cursor: pointer;
}

.csf-tool:hover {
  background: var(--v2-background-bg-layer-03, rgba(20, 40, 62, 0.8));
  color: var(--v2-text-text-base, #eafaff);
}

.csf-tool--on {
  background: var(--v2-background-bg-accent, #3b5cf6);
  color: var(--v2-text-text-inverse, #fafafa);
}

.csf-resize {
  position: absolute;
  right: 2px;
  bottom: 2px;
  z-index: 5;
  width: 20px;
  height: 20px;
  cursor: nwse-resize;
  opacity: 0.35;
  transition: opacity 0.14s ease;
  touch-action: none;
}

.csf:hover .csf-resize,
.csf:focus-within .csf-resize {
  opacity: 0.9;
}

.csf-resize::after {
  content: "";
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 10px;
  height: 10px;
  border-right: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-bottom: 2px solid var(--v2-text-text-faint, #5e83ad);
  border-radius: 0 0 2px 0;
}
`

function FloatingWindow() {
  const ctx = usePlugin()
  let root: HTMLDivElement | undefined
  let detachResize: (() => void) | null = null

  // Start at the absolute floor, not at the config defaults: the first viewport
  // clamp runs before the config is fetched and must not widen a restored small
  // window (for example 210 wide with `window.minWidth: 210`).
  const [minSize, setMinSize] = createSignal<Size>({ ...SIZE_FLOOR })
  const [size, setSize] = createSignal(
    readSize() ?? clampSize({ w: WIDTH, h: HEIGHT }, SIZE_FLOOR),
  )
  const [position] = createSignal(
    fit(readPosition() ?? defaultPosition(size().w, size().h), size().w, size().h),
  )
  const [settings, setSettings] = createSignal(false)
  const [dockBox, setDockBox] = createSignal<DockBox | null>(null)
  let reserved: HTMLElement | null = null

  const refreshDock = () => setDockBox(limitsBox())

  // Reserve the docked card's height below the limits widget, so the session
  // list starts under the window instead of behind it. The margin lives on the
  // widget host and is cleared when the widget or this plugin goes away.
  createEffect(() => {
    const box = dockBox()
    const anchor = box ? document.querySelector<HTMLElement>(LIMITS_SELECTOR) : null
    if (reserved && reserved !== anchor) {
      reserved.style.marginBottom = ""
      reserved = null
    }
    if (!anchor || !box) return
    anchor.style.marginBottom = `${size().h + DOCK_GAP + 8}px`
    reserved = anchor
  })

  const session = () => ctx.sessions.current()?.id ?? ""

  /** Writes only when the applied size actually changed. */
  let persistedSize = ""
  const persistSize = (value: Size) => {
    const key = `${value.w}x${value.h}`
    if (key === persistedSize) return
    persistedSize = key
    saveSize(value)
  }

  const persist = () => {
    persistSize(size())
  }

  onMount(() => {
    void (async () => {
      try {
        const cfg = normalizeConfig(
          JSON.parse(await ctx.client.rpc(Stargate).config({})),
        )
        const min = { w: cfg.window.minWidth, h: cfg.window.minHeight }
        setMinSize(min)
        const next = clampSize(size(), min)
        setSize(next)
        persistSize(next)
      } catch {
        setMinSize({ w: DEFAULT_CONFIG.window.minWidth, h: DEFAULT_CONFIG.window.minHeight })
      }
    })()

    const onViewportResize = () => {
      const next = clampSize(size(), minSize())
      setSize(next)
    }
    onViewportResize()

    // Follow the OpenCode Go limits widget: dock the window right below it and
    // keep it there when the sidebar, window, or widget changes.
    let dockTimer: ReturnType<typeof setTimeout> | undefined
    let dockedAnchor: HTMLElement | null = null
    const anchorObserver = new ResizeObserver(() => refreshDock())
    const bindAnchor = () => {
      const element = document.querySelector<HTMLElement>(LIMITS_SELECTOR)
      if (element === dockedAnchor) return
      anchorObserver.disconnect()
      dockedAnchor = element
      if (element) anchorObserver.observe(element)
    }
    const scheduleDock = () => {
      if (dockTimer !== undefined) return
      dockTimer = setTimeout(() => {
        dockTimer = undefined
        bindAnchor()
        refreshDock()
      }, 60)
    }
    const dockObserver = new MutationObserver(scheduleDock)
    dockObserver.observe(document.body, { childList: true, subtree: true })
    bindAnchor()
    refreshDock()

    const onVisibility = () => {
      if (document.visibilityState === "hidden") persist()
    }

    window.addEventListener("resize", onViewportResize)
    window.addEventListener("resize", scheduleDock)
    window.addEventListener("pagehide", persist)
    document.addEventListener("visibilitychange", onVisibility)
    onCleanup(() => {
      window.removeEventListener("resize", onViewportResize)
      window.removeEventListener("resize", scheduleDock)
      window.removeEventListener("pagehide", persist)
      document.removeEventListener("visibilitychange", onVisibility)
      if (dockTimer !== undefined) clearTimeout(dockTimer)
      dockObserver.disconnect()
      anchorObserver.disconnect()
      if (reserved) {
        reserved.style.marginBottom = ""
        reserved = null
      }
      detachResize?.()
    })
  })

  /**
   * Resizing follows the pointer from the bottom-right corner. The width stays
   * pinned to the docked sidebar column while the limits widget is present.
   */
  const beginResize = (event: PointerEvent) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()

    const start = {
      x: event.clientX,
      y: event.clientY,
      w: dockBox()?.width ?? size().w,
      h: size().h,
    }
    const pointerId = event.pointerId

    const move = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return
      moveEvent.preventDefault()
      const next = clampSize(
        {
          w: dockBox()?.width ?? start.w + moveEvent.clientX - start.x,
          h: start.h + moveEvent.clientY - start.y,
        },
        minSize(),
      )
      setSize(next)
      // Persist while dragging too: the pointerup can be lost when the cursor
      // leaves the app window or the window closes right after resizing.
      persistSize(next)
    }

    const detach = () => {
      window.removeEventListener("pointermove", move, true)
      window.removeEventListener("pointerup", end, true)
      window.removeEventListener("pointercancel", end, true)
      if (detachResize === detach) detachResize = null
    }

    const end = (endEvent: PointerEvent) => {
      if (endEvent.pointerId !== pointerId) return
      detach()
      persistSize(size())
    }

    detachResize?.()
    detachResize = detach
    window.addEventListener("pointermove", move, true)
    window.addEventListener("pointerup", end, true)
    window.addEventListener("pointercancel", end, true)

    const target = event.target
    if (target instanceof Element) {
      try {
        target.setPointerCapture(pointerId)
      } catch {}
    }
  }

  return (
    <div
      ref={root}
      class="csf"
      style={{
        left: `${dockBox()?.left ?? position().x}px`,
        top: `${dockBox()?.top ?? position().y}px`,
        width: `${dockBox()?.width ?? size().w}px`,
        height: `${size().h}px`,
        "max-width": "calc(100vw - 16px)",
        "max-height": "calc(100vh - 16px)",
      }}
      role="dialog"
      aria-label={ctx.t("panel.title")}
    >
      <style>{CSS}</style>
      <div class="csf-tools">
        <button
          type="button"
          class={`csf-tool${settings() ? " csf-tool--on" : ""}`}
          title={ctx.t("window.settings")}
          aria-label={ctx.t("window.settings")}
          aria-pressed={settings()}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setSettings(!settings())}
        >
          ⚙
        </button>
      </div>
      <div
        class="csf-resize"
        role="separator"
        aria-label={ctx.t("window.resize")}
        title={ctx.t("window.resize")}
        onPointerDown={beginResize}
      />
      <div class="csf-body">
        <StargateView
          session={session}
          compact
          settingsOpen={settings}
          onCloseSettings={() => setSettings(false)}
        />
      </div>
    </div>
  )
}

/**
 * Mounted in a global host slot, but portaled to <body>, so the fixed window
 * floats over every app screen and is never clipped by the panel layout.
 */
export function FloatingStargate() {
  return (
    <Show when={floatingOpen()}>
      <Portal mount={document.body}>
        <FloatingWindow />
      </Portal>
    </Show>
  )
}

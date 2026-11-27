import { usePlugin } from "@opencode/plugin/gui"
import { Show, createSignal, onCleanup, onMount } from "solid-js"
import { Portal } from "solid-js/web"
import { StargateView } from "./stargate/view"

/** The floating window is a compact 460×300 minimap. */
const WIDTH = 460
const HEIGHT = 300
const MARGIN = 16
const STORAGE_KEY = "2d-stargate:floating-position"

type Position = { x: number; y: number }

const [open, setOpen] = createSignal(false)

/** Shared with the command and menu item; false by default in every window. */
export const floatingOpen = open
export const setFloatingOpen = setOpen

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

const savePosition = (position: Position) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(position))
  } catch {}
}

const defaultPosition = (): Position => ({
  x: Math.max(MARGIN, window.innerWidth - WIDTH - MARGIN),
  y: Math.max(MARGIN, window.innerHeight - HEIGHT - MARGIN),
})

const fit = (position: Position, width = WIDTH, height = HEIGHT): Position => ({
  x: clamp(position.x, MARGIN, Math.max(MARGIN, window.innerWidth - width - MARGIN)),
  y: clamp(position.y, MARGIN, Math.max(MARGIN, window.innerHeight - height - MARGIN)),
})

const CSS = `
.csf {
  position: fixed;
  z-index: 2147482000;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: var(--v2-background-bg-base, #02060d);
  box-shadow: var(--v2-elevation-floating, 0 18px 48px rgba(0, 0, 0, 0.62));
  color: var(--v2-text-text-base, #9fc9ee);
  font: 11px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
  pointer-events: auto;
  cursor: grab;
}

.csf:active {
  cursor: grabbing;
}

.csf,
.csf * {
  box-sizing: border-box;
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

.csf-drag {
  cursor: grab;
  touch-action: none;
}

.csf-drag:active {
  cursor: grabbing;
}
`

function FloatingWindow() {
  const ctx = usePlugin()
  let root: HTMLDivElement | undefined
  let detachDrag: (() => void) | null = null

  const [position, setPosition] = createSignal(fit(readPosition() ?? defaultPosition()))
  const [settings, setSettings] = createSignal(false)

  const session = () => ctx.sessions.current()?.id ?? ""

  const clampPosition = () => {
    setPosition((current) =>
      fit(current, root?.offsetWidth ?? WIDTH, root?.offsetHeight ?? HEIGHT),
    )
  }

  onMount(() => {
    clampPosition()

    const onResize = () => clampPosition()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFloatingOpen(false)
    }

    window.addEventListener("resize", onResize)
    window.addEventListener("keydown", onKey)
    onCleanup(() => {
      window.removeEventListener("resize", onResize)
      window.removeEventListener("keydown", onKey)
      detachDrag?.()
    })
  })

  /**
   * Drag is driven by window-level listeners instead of pointer capture on the
   * grip. Solid delegates pointer events, so `currentTarget` inside the handler
   * is not reliably the 24px grip; without this the pointer left the grip after
   * a few pixels and the window stopped following.
   */
  const beginDrag = (event: PointerEvent) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()

    const start = position()
    const offsetX = event.clientX - start.x
    const offsetY = event.clientY - start.y
    const pointerId = event.pointerId

    const move = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return
      moveEvent.preventDefault()
      setPosition(
        fit(
          {
            x: moveEvent.clientX - offsetX,
            y: moveEvent.clientY - offsetY,
          },
          root?.offsetWidth ?? WIDTH,
          root?.offsetHeight ?? HEIGHT,
        ),
      )
    }

    const detach = () => {
      window.removeEventListener("pointermove", move, true)
      window.removeEventListener("pointerup", end, true)
      window.removeEventListener("pointercancel", end, true)
      if (detachDrag === detach) detachDrag = null
    }

    const end = (endEvent: PointerEvent) => {
      if (endEvent.pointerId !== pointerId) return
      detach()
      savePosition(position())
    }

    detachDrag?.()
    detachDrag = detach
    window.addEventListener("pointermove", move, true)
    window.addEventListener("pointerup", end, true)
    window.addEventListener("pointercancel", end, true)

    // The window listeners already do the work; capture is only a nicety for
    // pointers that leave the app window while the button is held.
    const target = event.target
    if (target instanceof Element) {
      try {
        target.setPointerCapture(pointerId)
      } catch {}
    }
  }

  const resetPosition = () => {
    const next = fit(defaultPosition())
    setPosition(next)
    savePosition(next)
  }

  /**
   * Everything that is not a control drags the window. The settings panel is
   * excluded as a whole so its backdrop can be used for scrolling and selecting,
   * and form controls keep their normal click/drag behavior.
   */
  const fromControl = (event: Event) => {
    const target = event.target
    return (
      target instanceof Element &&
      !!target.closest("button, input, textarea, select, a, label, .csg-settings")
    )
  }

  return (
    <div
      ref={root}
      class="csf"
      onPointerDown={(event) => {
        if (fromControl(event)) return
        beginDrag(event)
      }}
      onDblClick={(event) => {
        if (fromControl(event)) return
        resetPosition()
      }}
      style={{
        left: `${position().x}px`,
        top: `${position().y}px`,
        width: `${WIDTH}px`,
        height: `${HEIGHT}px`,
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
          class="csf-tool csf-drag"
          title={ctx.t("window.drag")}
          aria-label={ctx.t("window.drag")}
          onPointerDown={beginDrag}
          onDblClick={resetPosition}
        >
          ⠿
        </button>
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
        <button
          type="button"
          class="csf-tool"
          title={ctx.t("window.close")}
          aria-label={ctx.t("window.close")}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setFloatingOpen(false)}
        >
          ×
        </button>
      </div>
      <div class="csf-body">
        <StargateView session={session} compact settingsOpen={settings} />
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

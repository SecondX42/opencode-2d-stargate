import { Command, MenuItem, Plugin, Slot } from "@opencode/plugin/gui"
import { definition } from "./gui/definition"
import { FloatingStargate, floatingOpen, setFloatingOpen } from "./gui/floating"

/**
 * `./gui-experimental` entry: runs in every OpenCode Desktop window.
 * `setup` is synchronous and only registers contributions; slow work belongs
 * inside the components it renders.
 */
export default Plugin.define({
  ...definition,
  setup(ctx) {
    const toggle = () => {
      if (floatingOpen()) {
        setFloatingOpen(false)
        return
      }

      if (!ctx.sessions.current()) {
        ctx.toast.show({ title: ctx.t("toast.noSession") })
        return
      }

      setFloatingOpen(true)
    }

    ctx.add(
      Command,
      (): Command => ({
        id: "open",
        title: ctx.t("command.open"),
        description: ctx.t("command.open.description"),
        keywords: "2d stargate панель окно",
        group: ctx.t("panel.title"),
        section: "navigation",
        bind: "mod+shift+alt+d",
        run: toggle,
      }),
    )

    ctx.add(
      MenuItem,
      (): MenuItem => ({
        menu: "session.panel",
        id: "main",
        title: ctx.t("panel.title"),
        icon: "grid-plus",
        opened: floatingOpen(),
        run: toggle,
      }),
    )

    // A global slot gives the floating window the plugin context and a stable
    // owner. The component itself portals to <body>, so it is not clipped by
    // the app layout and can float over any screen.
    ctx.add(Slot, {
      at: "window.bottom",
      render: () => <FloatingStargate />,
    })
  },
})

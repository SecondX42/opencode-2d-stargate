# OpenCode Desktop plugins

A small collection of GUI plugins for OpenCode Desktop. Each plugin is a
self-contained package in its own folder.

| Plugin | What it does |
| --- | --- |
| [`2d-stargate`](2d-stargate/) | Floating Canvas 2D stargate: sessions send beams through the portal, answers strike it, subagents get smaller beams. |
| [`go-limits`](go-limits/) | Compact OpenCode Go allowance meter in the sidebar, above the **New session** button. |
| [`console-contrast`](console-contrast/) | Terminal-style markdown contrast for assistant replies. |

## Install

Copy the plugin folder you need into OpenCode's global plugin directory:

```text
~/.config/opencode/plugins/<plugin>/
```

OpenCode Desktop discovers immediate plugin package directories there and loads
the `./gui-experimental` part automatically. Restart the app or use `/reload`
after adding a plugin.

## Build

Each folder has its own `package.json`:

```bash
cd 2d-stargate
npm install
npm run build
```

The committed `dist/gui-experimental.cjs` (and `go-limits/gui-experimental.cjs`)
is the bundle OpenCode Desktop loads, so a normal install needs no build step.

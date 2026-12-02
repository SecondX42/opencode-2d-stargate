# OpenCode plugins

Small GUI plugins for OpenCode Desktop, kept in one repository:

- **2D stargate** (this folder) — a floating Canvas 2D stargate that shows what the
  current session is doing.
- **[go-limits](go-limits/)** — a compact OpenCode Go subscription meter in the
  sidebar.

Each plugin is self-contained: copy the folder you need into
`~/.config/opencode/plugins/`.

## 2D stargate

A small floating stargate for OpenCode Desktop. It shows what the current session
is doing: every step sends a beam through the portal, every answer strikes it,
and subagents get their own smaller beams. Pure Canvas 2D — no WebGL, no assets.

![demo](docs/demo.gif)

## Install

Put this folder in OpenCode's global plugin directory:

```text
~/.config/opencode/plugins/2d-stargate/
```

OpenCode Desktop loads `./gui-experimental` automatically. Then run `/reload` or
restart the app. No build step or dependencies are needed.

## Use

- `mod+shift+alt+d` or the command palette → **Open/hide 2D stargate**
- The window is always docked directly under the OpenCode Go limits; the session
  list flows below it. Without the `go-limits` widget it keeps its last free position.
- Resize it vertically from the bottom-right corner; `⚙` opens live settings;
  `A` fires random test beams.

Visual settings live in `2d-stargate.config.json`; the `⚙` panel edits the same
file. The resize limits are `window.minWidth` and `window.minHeight` there.

## Build

Only needed for development:

```bash
npm install
npm run build
```

`npm run preview` opens a standalone tuning page.

## go-limits

The `go-limits/` folder is a separate GUI-only plugin: a compact three-bar meter
for the OpenCode Go rolling, weekly and monthly allowances. It sits at the top of
the sidebar, above the **New session** button, and the stargate docks under it.

Install it the same way:

```text
~/.config/opencode/plugins/go-limits/
```

See [go-limits/README.md](go-limits/README.md) for details.

# 2D stargate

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

- `mod+shift+alt+d` or the command palette → **Open 2D stargate**
- Drag the window from any empty spot; resize it from the bottom-right corner.
- `Esc` or `×` closes it; `⚙` opens live settings; `A` fires random test beams.

Visual settings live in `2d-stargate.config.json`; the `⚙` panel edits the same
file. The resize limits are `window.minWidth` and `window.minHeight` there.

## Build

Only needed for development:

```bash
npm install
npm run build
```

`npm run preview` opens a standalone tuning page.

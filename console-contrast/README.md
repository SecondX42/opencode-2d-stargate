# Console Contrast — OpenCode Desktop plugin

Renders assistant replies in OpenCode Desktop the way the terminal UI prints
them, instead of the scaled, airy desktop markdown layout:

- monospace text (`--font-family-mono`) at terminal metrics — 16px, line-height
  1.32, terminal body color;
- headings at body size, bold and colored;
- bold text, emphasis, links and inline code in the console colors;
- inline code as flat text — the chip background and padding are removed, path
  and highlighted snippets are forced to the single code green;
- dash list markers, terminal indentation, no gaps between list items;
- tables drawn as a plain full grid, like the terminal, instead of a raised
  card with rounded corners and a shaded body;
- paragraphs and blocks separated by roughly one blank line.

![Ответ в консольном стиле](docs/console-style.png)

## Palette

The colors are the console palette sampled from a terminal screenshot, hardcoded
as `--cc-*` variables at the top of `src/console-contrast.css`, so they do not
follow **Settings › General › Theme**:

| Token            | Value     | Used for                     |
| ---------------- | --------- | ---------------------------- |
| `--cc-text`      | `#eeeeee` | body text, list markers      |
| `--cc-heading`   | `#9d7cd8` | headings, table headers      |
| `--cc-strong`    | `#f5a742` | bold text                    |
| `--cc-code`      | `#7fd88f` | inline code                  |
| `--cc-link`      | `#fab283` | links                        |
| `--cc-emph`      | `#e5c07b` | emphasis, quotes             |
| `--cc-rule`      | `#888888` | table borders, rules, quotes |

Change those seven values to re-tune the whole transcript.

The monospace block at the top of `src/console-contrast.css` is separate from
the rest: delete it to keep the desktop's sans-serif prose and only take the
colors and layout.

## Layout

```
src/
├── gui.tsx                  ./gui-experimental entry, adds the Style
└── console-contrast.css     The injected CSS
```

The package is GUI-only: it has no server entry, so its id is the package name
`console-contrast`.

## Build

```bash
npm install
npm run build        # one-off build
npm run watch        # rebuild on every change, reloads the GUI live
npm run typecheck    # tsc --noEmit
```

## Load

The plugin lives in the global discovery directory:

```text
~/.config/opencode/plugins/console-contrast/
```

OpenCode discovers immediate plugin package directories there automatically,
and OpenCode Desktop loads the `./gui-experimental` part for every window.
No `plugins` entry in `opencode.json` is needed.

To turn it off, add `"-console-contrast"` to `plugins` in
`~/.config/opencode/opencode.json`, or use
**Settings › Extensions › Plugins**.

## Notes

- The GUI plugin API is experimental (`gui-experimental`) and may change
  between OpenCode releases. `@opencode/plugin` is pinned to `2.4.1`.
- The selectors use the app's internal `data-component` attributes. If a future
  release renames them, adjust `src/console-contrast.css`.

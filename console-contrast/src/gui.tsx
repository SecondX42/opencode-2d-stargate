import { Plugin, Style } from "@opencode/plugin/gui"
import css from "./console-contrast.css?inline"

/**
 * `./gui-experimental` entry: runs in every OpenCode Desktop window.
 *
 * The terminal UI colors markdown elements separately (headings, bold text,
 * inline code, links), while the desktop transcript paints them with a single
 * text token. This contribution puts the terminal colors back on top of the
 * desktop markdown renderer.
 */
export default Plugin.define({
  setup(ctx) {
    ctx.add(Style, css)
  },
})

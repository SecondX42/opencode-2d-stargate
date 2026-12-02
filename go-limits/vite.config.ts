import { defineConfig } from "vite"
import { gui } from "@opencode/plugin/gui/vite"

// A local plugin directory without `exports` resolves the GUI bundle by its
// conventional root file name, so emit it at the package root.
export default defineConfig({ plugins: [gui({ outFile: "gui-experimental.cjs" })] })

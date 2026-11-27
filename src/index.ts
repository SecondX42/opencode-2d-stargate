import { readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { Plugin } from "@opencode/plugin"
import { normalizeConfig, type StargateConfig } from "./config"
import { Stargate } from "./rpc"

/** The plugin directory: `2d-stargate.config.json` sits next to `package.json`. */
const pluginRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")

const configFile = () => process.env.PLUGIN_2D_STARGATE_CONFIG || join(pluginRoot, "2d-stargate.config.json")

function readConfig(): StargateConfig {
  try {
    return normalizeConfig(JSON.parse(readFileSync(configFile(), "utf8").replace(/^\uFEFF/, "")))
  } catch {
    return normalizeConfig(undefined)
  }
}

/**
 * Validates the text from the GUI and writes it back. The config is normalized
 * first, so a bad payload can never corrupt the file, and a temp file plus a
 * rename keeps the existing config intact if the write is interrupted.
 */
function writeConfig(raw: string): boolean {
  const file = configFile()
  const temp = `${file}.tmp`

  try {
    const next = normalizeConfig(JSON.parse(raw))
    writeFileSync(temp, `${JSON.stringify(next, null, 2)}\n`, "utf8")
    renameSync(temp, file)
    return true
  } catch {
    return false
  }
}

/**
 * Server part: it has filesystem access, so it reads the human-readable config
 * and hands it to the GUI. The file is read per request, so edits apply the
 * next time the panel mounts (or after `/reload`). Live tweaks are written back
 * through `save` and are picked up the same way.
 */
export default Plugin.define({
  id: "2d-stargate",
  async setup(ctx) {
    const registration = await ctx.rpc.register(Stargate, {
      config: async () => JSON.stringify(readConfig()),
      save: async ({ config }) => writeConfig(config),
    })

    return () => void registration.dispose()
  },
})

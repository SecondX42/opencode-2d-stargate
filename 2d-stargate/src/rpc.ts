import { Schema } from "effect"
import { Rpc } from "@opencode/plugin/rpc"

const portable = Schema.toStandardSchemaV1

/**
 * Typed contract between the server part and the GUI.
 *
 * `config` returns the normalized contents of `2d-stargate.config.json` as JSON
 * text: the file is user-edited and validated at runtime by
 * `normalizeConfig`, so the wire format stays a string.
 *
 * `save` takes the same JSON text, validates it and writes it back to the file,
 * so live tweaks from the panel survive a reload or a restart.
 */
export const Stargate = Rpc.define({
  id: "2d-stargate",
  methods: {
    config: {
      input: portable(Schema.Struct({})),
      output: portable(Schema.String),
    },
    save: {
      input: portable(Schema.Struct({ config: Schema.String })),
      output: portable(Schema.Boolean),
    },
  },
  events: {},
})

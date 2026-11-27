# 2D stargate — OpenCode Desktop plugin

A floating stargate minimap plugin for OpenCode Desktop. It renders a fixed
isometric 2.5D energy disc entirely with the Canvas 2D API and animates what a
session is doing: each step sends a cool beam up through the portal, each answer
lands as a fire strike, and subagents get their own smaller beam pairs.

There is no WebGL, no three.js, no 3D mesh, no shader and no image asset. The
isometric angle and framing are fixed (45° turn, 2:1 foreshortening) with a
visible side wall: the view cannot be panned, zoomed or rotated. The window is a
borderless, titleless minimap that follows the OpenCode theme and can be dragged
from any empty spot or its grip.

## Screenshots

<p align="center">
  <img src="docs/stargate.png" alt="An answer striking the stargate" width="820" />
</p>

<p align="center">
  <img src="docs/floating.png" alt="Floating minimap window" width="260" />
  <img src="docs/strike.png" alt="Fire strike in the floating window" width="260" />
  <img src="docs/settings.png" alt="Compact settings panel" width="260" />
</p>

## What is here

```
2d-stargate.config.json  Human-readable settings (see below)
src/
├── index.ts              Server part: reads the config, serves it over RPC
├── rpc.ts                Typed RPC contract (config)
├── config.ts             Config types, defaults and normalization
├── gui.tsx               ./gui-experimental entry (runs in every Desktop window)
└── gui/
    ├── definition.ts     i18n declared with Plugin.define
    ├── floating.tsx      Draggable minimap window (Slot + Portal)
    └── stargate/
        ├── view.tsx      Canvas, config fetch, resize/visibility lifecycle
        ├── stage.ts      Canvas 2D surface, fixed isometric camera and scene wiring
        ├── scene.ts      Disc, beams, sparks and the star field
        ├── film.ts       2.5D membrane: rim, side wall, heat and tears
        ├── fog.ts        Isometric mist: CPU fluid simulation plus soft puffs
        ├── strike.ts     One launch + fire pair, shared by the main and subagents
        ├── launch.ts     Cool beam that shoots the context up and out
        ├── beam.ts       Fire beam that pierces the disc per answer
        ├── motes.ts      Spark pool the beams dissolve into
        ├── textures.ts   Painted beam strips, cloud puffs and sparks
        ├── camera.ts     Fixed-isometric camera (no pan, zoom or rotation)
        ├── noise.ts      Small CPU noise helpers for the painted textures
        └── types.ts      Isometric viewport helpers and module contracts
```

The GUI bundle is built to `dist/gui-experimental.cjs`; the package `exports`
map points `./gui-experimental` at it.

## Build

```bash
npm install
npm run build        # one-off build
npm run watch        # rebuild on every change, reloads the GUI live
npm run typecheck    # tsc --noEmit
```

The scene uses only the browser's Canvas 2D API, so the bundle is small and has
no rendering dependency. Nothing is loaded from a CDN at runtime, and the
plugin works offline.

For visual tuning there is also a standalone preview page (it is not part of
the plugin package):

```bash
npm run preview
# open http://localhost:5180/preview/
```

The preview supports a few deterministic scenarios while tuning, for example
`/preview/?scenario=pierce&freeze=2600` (charge, break-through, sparks) or
`/preview/?bench=1` (a frame-time measurement in the hint line).

## Load

The plugin lives in the global discovery directory:

```text
~/.config/opencode/plugins/2d-stargate/
```

OpenCode discovers immediate plugin package directories there automatically, and
OpenCode Desktop loads the `./gui-experimental` part for every window. No
`plugins` entry in `opencode.json` is needed.

To turn the whole plugin off, add `"-2d-stargate"` to `plugins` in
`~/.config/opencode/opencode.json`.

Use it:

- Command palette: **Open 2D stargate** (`mod+shift+alt+d`) — shows or hides the
  floating window.
- Session panel **+** menu: **2D stargate** — the same toggle.

The plugin no longer registers a side-panel tab. It is a frameless floating
minimap-style window with no title bar: the window surface, borderless shadow,
text and controls follow the active OpenCode theme. One tool cluster appears in
the top-left corner on hover, with the same frame, hover and active behavior for
all three buttons: `⠿` drags the window, `⚙` opens settings below the cluster,
and `×` closes the window. The window can be dragged from any empty spot —
canvas, edges, background — while controls and the settings panel keep their
normal click and scroll behavior. Double-clicking any drag area snaps the window
back to the bottom-right corner; `Esc` also closes it. The canvas is
display-only: it does not pan or zoom.

The grouped `⚙` opens a compact 236 px settings panel: the test buttons (`↑`,
`↓`, `S↑`, `S↓`) live on its first row, and `A` toggles hands-free mode —
every 1.1–2.6 s it fires a random main or subagent beam, above or below, until
pressed again (it keeps running while the panel is closed). The tabs below switch between one
group at a time — membrane glow, spread and tear; the field's dent,
radius and memory; fog density/opacity/color; beam charge, thickness, impact and
color; spark size and life; and subagent scale plus the idle drift. Only one
group is shown, so the panel stays short and most of the portal remains visible.
Opening the panel also eases the fixed field to the right and scales it to 80%,
so the part being tuned stays visible beside the panel instead of underneath it.
`Сброс` restores the values the window started with. Every
change is written back to `2d-stargate.config.json` (debounced, with the last
write flushed when the window closes), so it survives closing the window,
`/reload` and restarts. Test beams use their own instances, so they never
disturb a real session's beams.

Every step sent to the provider shoots a cool beam up from below the portal and
out of the top (`session.step.started`). As soon as it is gone, a fire-toned
strike charges silently over a random point inside the energy membrane: nothing
is drawn on the disc, then a laser-thin ray falls from far above the frame and
presses against the disc until the step ends (`session.step.ended`/`failed`)
or the session goes idle. The break-through is a bright punch with a strong
local surge across the membrane and a small screen shake
(`beam.impactKick`); the ray scatters into sparks as it punches through, shoots
below the disc and then dims out instead of being cut off at the disc. There is
no timeout, so a long answer keeps the beam pressing for as long as its tokens
stream.

The isometric disc behaves like a stretched energy membrane. Its side wall makes
the thickness visible, so it reads as a 2.5D object rather than a flat decal.
The blue context crosses the top surface almost freely, leaving only a light
ripple. The fire ray holds one steady line and visibly fights the field: the
membrane across the strike radius warms, dents and ripples until the strike
finally gets through. The break-through tears a ragged hole in the membrane,
then the tear heals. The ray's tip shoots through the hole and keeps travelling
below the disc; the shaft then sinks and dissolves, so it reads as a laser
passing through instead of a pillar cut off at the film. A procedural mist lies
inside the disc too: a few offset 2D sheets plus soft puffs, so it reads as a
bank of low fog with real volume. A small fluid simulation runs underneath it:
charging strikes stir the existing mist into a vortex and squeeze it toward the
target, a break-through shoves it outward into a ring and leaves a hole.
Nothing is spawned in empty air: the fog is only ever the mist that was already
there, pulled in before the strike and pushed away by it. The spot then heals
slowly once the ray breaks through.

This follows the session routed in the app. Subagent sessions (children of that
session, including nested ones) get their own smaller beam pairs in the same
disc, scaled by `subagent.scale`, so parallel work shows up without touching the
main strike. Every live beam keeps its own dent, surge, wound and tear in
the membrane, so any number of strikes up to `subagent.max` can react at the
same time instead of sharing two fixed effect slots.

## Configuration

Everything visual lives in `2d-stargate.config.json`, next to `package.json`.
Edit it, reopen the floating window (or run `/reload`), and the changes apply;
no rebuild is needed. The settings overlay writes the same file through the
server part, so overlay edits and hand edits share one source of truth (the file
is rewritten normalized: full keys, clamped values). Missing or invalid fields fall back to
the defaults built into `src/config.ts`, and every number is clamped to a sane
range.

Lengths are in "world units" of the isometric disc. Ten world units span almost
the whole window width (the squashed height fits with room to spare), and
`camera.zoom` scales that up or down in the file. The isometric angle and
framing are fixed: 45° turn, 2:1 vertical foreshortening, and a visible side
wall. Only the idle drift moves the view; panning and zooming by hand are
disabled.

The file is grouped by what it affects:

- `panel` — minimum height of the floating content and a fallback background
  gradient. The actual window surface, shadow, text, borders and controls use
  the active OpenCode theme's `--v2-*` CSS tokens, so the window follows the
  app's light/dark theme.
- `film` — the energy membrane covering the portal: `color`, `opacity` and the
  outer `spread` it fades out at. A break-through tears the membrane open for `tearLife` seconds;
  `tear` is the radius of that hole.
- `beam` — the fire strike: colors, radii, `length`, charge (`chargeTime`),
  slam and pierce times, camera punch (`impactKick`), strike radius
  (`impactRadiusMin`/`Max`) and impact flare. `impactRadiusMax` is a ceiling:
  the runtime clamps every strike to the live membrane rim minus the flare,
  shock-wave and tear margin, so rays can land almost anywhere on the disc
  without the explosion leaving it.
- `launch` — the upward context beam: colors, radii, `length`, rise/fade times,
  and the radius range it launches from; it uses the same live near-rim margin
  as the fire strike.
- `subagent` — `scale` of a subagent's beam pair relative to the main one, and
  `max` how many of them can exist at once.
- `motes` — the sparks beams dissolve into: `size` and `life`, the
  break-through `burst`, `speed`/`spread`/`drag`/`rise` of their drift, and
  `wake` sparks per second left behind moving beams.
- `field` — how the membrane reacts to a hit: `wobble` (how strongly the 2D
  wound dims the membrane and weights the dent), `radius` (the area around the
  hit that lights up and ripples), `speed` and `damping` of the local vibration,
  and `memory` (seconds the membrane keeps swirling around the wound and stays
  slightly caved in after a strike).
- `fog` — the mist inside the portal: `color`, `opacity`, `density`, how long the
  cleared hole takes to heal (`life`; it starts closing right away, slower than
  the membrane's tear), how strongly and fast the currents pull the mist before
  a strike (`gather`, `damp`), how strongly a charge draws the existing mist in
  (`thicken`), how quickly the mist settles back to rest (`relax`), the residual
  size the spot keeps while the beam grinds (`hold`), the noise `scale`, the
  number of offset mist `layers` and their `thickness`, and `puffs` (soft billboard
  clouds that give the fog its body; 0 disables them). The break-through hole is
  exactly the width of the membrane's tear (`film.tear`), so the fog and the
  film open the same-sized hole.
- `camera` — initial `zoom` and its limits, plus the idle `drift` amplitude and
  `driftSpeed`. The isometric yaw and tilt are fixed constants and the canvas
  has no pan or zoom input, so there are no yaw, pitch, distance or
  auto-rotation keys to accidentally turn the disc into 3D.

`PLUGIN_2D_STARGATE_CONFIG` can point the server part at another file instead;
reads and saves both go to that path.

## How it works

- `Plugin.define({ id })` in `src/index.ts` is the server part. It has filesystem
  access, so it reads `2d-stargate.config.json`, normalizes it and returns it
  from the `config` RPC method.
- `Plugin.define({ ...definition, setup })` in `src/gui.tsx` is the GUI part; it
  contributes the `Command` and `MenuItem` that toggle the window, plus a global
  `Slot` that hosts the floating component.
- `gui/floating.tsx` renders the draggable minimap through a Solid `Portal` to
  `<body>`, so the app's layout cannot clip it. It owns the position, dragging
  from any non-control area, the shared `⠿`/`⚙`/`×` tool cluster, the settings
  open state, `Esc`/`×` closing, the double-click position reset and the saved
  bottom-right position. The body is the compact stargate view.
  The shell is borderless and titleless; its surface, shadow, text and controls
  use the active OpenCode `--v2-*` theme tokens.
- `stargate/view.tsx` fetches the config, then owns the canvas and its
  environment: `ResizeObserver` for sizing, `IntersectionObserver` plus
  `visibilitychange` to pause the render loop, and a Canvas 2D fallback. The
  canvas has no pointer or wheel handlers, so the view cannot be moved.
- `stargate/stage.ts` gets a 2D context (scaled by the device pixel ratio),
  owns the camera and the scene, clears the canvas and draws one frame.
  `camera.ts` uses a fixed isometric projection (45° yaw, 2:1 squash, fixed
  `lift`) with no pan or zoom input. A break-through applies a short
  screen-space shake.
- `stargate/scene.ts` builds the star field, the membrane, the mist and every
  strike, and draws them back to front. It keeps one full-scale pair
  for the window's session and a capped map of smaller pairs per subagent
  session, plus the independent test pairs.
- `stargate/film.ts` draws the membrane into a screen-space offscreen layer:
  an isometric radial base, a glowing rim, local heat, ripple rings and
  remembered wounds. A separate dark
  side wall is drawn behind the layer, between the lower halves of two offset
  ellipses, so the disc has real 2.5D thickness. Tears are punched out with
  `destination-out` using a ragged elliptical polygon, then a hot rim is drawn
  around the hole; because the layer is composited additively, the background
  and stars show through.
- `stargate/fog.ts` runs a small CPU fluid simulation on a 128×128 grid
  (density plus a velocity field) and draws it as offset sheets plus soft puffs
  projected into the same isometric ellipse. While a beam charges, the
  simulation sucks the existing mist toward the target and squeezes it denser
  instead of adding new fog; a hit shoves that same mist outward into a ring and
  leaves a ragged dark hole. Sheets and puffs share the same density and
  current, so the haze moves as one volume. The break-through hole is exactly
  the width of the membrane tear (`film.tear`); after the beam lets go the fog
  starts healing at once on a longer, smooth curve than the film's tear
  (`fog.life`).
- `stargate/textures.ts` paints every texture on a 2D canvas at startup: soft
  beam strips, cloud puffs and sparks. No image
  files are shipped. `textures.tint()` caches a solid-colour copy per texture
  and colour, so live colour edits are cheap.
- `stargate/launch.ts`, `beam.ts`, `strike.ts` and `motes.ts` own the beam state
  machines and the spark pool. Each beam draws a painted outer strip and a hot
  core strip along a strictly vertical screen-space ray, with a glow at the head
  and an impact flare at the disc; sparks are projected onto the isometric disc
  and rise on the screen-vertical axis with the fixed `lift`.
- Everything is disposed in `onCleanup`: offscreen canvases, caches, the scene
  and every strike pair.

## Distribution

Ship `package.json`, `2d-stargate.config.json`, `src/`, `dist/` and optionally
the `preview/` folder. The recipient does not run a build and does not need
`node_modules`: the rendering code has no third-party runtime dependency, and
the server part only imports `@opencode/plugin`, which the app provides.

## Notes

- The GUI plugin API is experimental (`gui-experimental`) and may change between
  OpenCode releases. Pin `@opencode/plugin` to the version of the app you target.
- After editing server code, reload plugins with `/reload` (or restart the
  service). GUI changes reload on rebuild.

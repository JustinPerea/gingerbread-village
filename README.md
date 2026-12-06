# FACTORY // Gingerbread Village — 3D Snow Globe

**[Live Demo → https://justinperea.github.io/gingerbread-village/](https://justinperea.github.io/gingerbread-village/)**

An orbitable Three.js gingerbread village snow globe and cozy builder sandbox inspired by Factory AI Droids, framed inside a stark dark Factory engineering console. Orbit the glass dome, shake up a 1,280-snowflake 3D vortex, light hearths, inspect gingerbread architecture in CAD wireframe mode, and decorate the village at your own pace.

Built for [Factory Guildmas Stop O](https://factory.com/guildmas/stops/o) in a Factory Workstream.

![Default Midnight Overview](screenshots/01-hero-snow-globe.png)

## Highlights

### 3D Snow Globe & Architecture
- **Machined Pedestal & Crystal Dome:** Obsidian snow globe base with brushed Factory nameplate plaque, 16 pulsing telemetry LEDs, toggleable crystal glass dome (`V`), sculpted snow terrain with frozen sugar-glass pond, and 1,280 3D snowflakes powered by spring vortex physics (`SPACE` to shake).
- **Lighting Moods & CAD Inspection:** Switch seamlessly between **Midnight**, **Twilight**, and **Aurora** skies, orbit freely or snap to **Overview**, **Street**, and **Top CAD** camera presets, and toggle **CAD Blueprint Wireframe** (`G`) to inspect geometry.
- **6 Handcrafted Hero Buildings:**
  - `BLDG-01` **Droid HQ · Main Bakery** — Steep A-frame hall, twin frosting spires, spinning peppermint gear medallion.
  - `BLDG-02` **Frosting Foundry** — Sawtooth bakery workshop, rotating peppermint waterwheel, twin frosted icing silos.
  - `BLDG-03` **Gumdrop Observatory** — Spiced-cookie tower, scalloped royal-icing dome cupola, rotating candy-glass telescope and beacon.
  - `BLDG-04` **Cocoa Cottage** — Alpine chalet with pretzel-timber window grilles, marshmallow chimney, and candy-cane porch.
  - `BLDG-05` **Peppermint Gatehouse** — Twin watch-turrets bridged by a sweeping striped candy-cane archway and hanging lantern.
  - `BLDG-06` **Sugar-Pine Mill** — Tapered gingerbread windmill tower with 4 rotating frosted wafer-cookie sails.
- **Pure Procedural Web Audio (`M`):** Zero external audio files — synthesized celesta chimes, snow-globe glass swirl, chimney hearth puffs, royal-icing sparkles, camera shutter, and droid parade fanfare.

![Build Mode & Aurora Lighting](screenshots/02-builder-aurora.png)

### Cozy Builder Sandbox & Milestones
- **12 Craftable 3D Pieces:** Place and arrange pieces across **Houses** (`Ginger Cottage`, `Cookie Tower`, `Candy Chalet`, `Cocoa Stall`), **Candy & Trees** (`Frosted Pine`, `Candy Cane`, `Peppermint Swirl`, `Gumdrop Cluster`), and **Lights & Life** (`Peppermint Lamp`, `Droid Snowman`, `Factory Droid`, `Marshmallow Brazier`).
- **Full Sandbox Controls:** Rotate (`R`), cycle scale (`S`), erase (`E`), undo (`Ctrl+Z`), switch starter village presets (`Classic`, `Forest`, `Market`, `Clear`), export PNG snapshots (`P`), and persist your village automatically in `localStorage`.
- **6 Cozy Milestones & Crown Rewards:** Complete all 6 stress-free milestones to unlock the **Golden Sugar-Star Crown** atop Droid HQ and the orbiting **Candy Express Hover-Sleigh**.

![CAD Blueprint Wireframe & Droid HQ Inspector](screenshots/03-blueprint-inspector.png)

## Factory AI Design System

The console shell pairs a disciplined monochrome surface hierarchy with two purposeful signal accents and spiced gingerbread warmth inside the globe:

| Token | Hex | Role |
| --- | --- | --- |
| Void Console | `#020202` | Top bar, console framing, deep stage backdrop |
| Dark Canvas | `#101010` | Telemetry cells, cards, builder dock surfaces |
| Bone Dispatch | `#EEEEEE` | Inverted Structure Inspector dispatch card |
| Signal Orange | `#EF6F2E` | Active Factory indicators, hearth telemetry, crown status |
| Metric Green | `#A0CA92` | Milestone completion states and healthy telemetry |
| Spiced Biscuit | `#8B5429` | Procedural baked gingerbread cookie materials |

Typography uses **Geist** (`400`/`500`) for display and prose alongside **Geist Mono** (`12px`) for telemetry readouts, console logs, and keycaps.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `SPACE` | Shake the 3D snow globe |
| `1` / `2` | Switch between Inspect and Build modes |
| `G` | Toggle Blueprint CAD wireframe overlay |
| `V` | Toggle crystal glass dome visibility |
| `R` / `S` | Rotate (30°) / cycle scale of placement ghost |
| `E` / `Ctrl+Z` | Toggle Eraser / undo last placement |
| `P` | Export PNG snapshot |
| `M` / `ESC` | Toggle procedural audio / close inspector |

## Running Locally & Rebuilding

- **Play Online:** Open [https://justinperea.github.io/gingerbread-village/](https://justinperea.github.io/gingerbread-village/) in any WebGL-enabled browser.
- **Run Locally:** Clone the repo and serve the directory over HTTP (or open `index.html` directly, which loads the prebuilt `dist/app.bundle.js`):
  ```bash
  python3 -m http.server 8080
  ```
- **Rebuild from Source:**
  ```bash
  npm install
  node scripts/build.mjs
  ```
  `scripts/build.mjs` bundles Three.js and the ES modules into `dist/app.bundle.js` (and also generates local offline single-file HTML and ZIP packages in `dist/`).

## Project Structure

- `index.html` — Factory console shell, Open Graph metadata, and 3D snow globe viewport
- `src/tokens.css`, `src/styles.css` — Factory monochrome + Signal Orange / Metric Green design tokens and layout
- `src/state.js` — Shared globe constants, terrain heightfield, piece catalog, presets, milestones, and `localStorage` persistence
- `src/assets3d.js` — Procedural Three.js CanvasTextures, obsidian pedestal and dome, 6 hero buildings, 12 sandbox pieces, 3D droids, and crown rewards
- `src/snowglobe.js` — Three.js WebGL scene, orbit camera, lighting moods, 3D snowfall physics, raycasting, and placement ghost
- `src/audio.js` — Procedural Web Audio winter-engineering synthesizer
- `src/dispatch-log.js` — Monospace terminal activity feed and interactive CLI quick commands
- `src/ui.js`, `src/main.js` — Structure Inspector dispatch card, Cozy Builder dock, telemetry strip, manifest table, and bootstrap
- `dist/app.bundle.js` — Prebuilt minified IIFE bundle served directly by GitHub Pages
- `scripts/build.mjs` — esbuild bundler, single-file HTML inliner, and ZIP packager
- `screenshots/` — Verified renders featured above and used for social link previews

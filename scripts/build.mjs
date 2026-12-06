#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const STAGING_ROOT = path.join(DIST_DIR, '.staging');
const PACKAGE_FOLDER = 'gingerbread-village';

const BUNDLE_OUT = path.join(DIST_DIR, 'app.bundle.js');
const STANDALONE_NAME = 'gingerbread-village-standalone.html';
const STANDALONE_OUT = path.join(DIST_DIR, STANDALONE_NAME);
const ZIP_NAME = 'gingerbread-village.zip';
const ZIP_OUT = path.join(DIST_DIR, ZIP_NAME);

const CSS_FILES = ['src/tokens.css', 'src/styles.css'];
const MODULAR_SRC_FILES = [
  'src/tokens.css',
  'src/styles.css',
  'src/state.js',
  'src/assets3d.js',
  'src/audio.js',
  'src/dispatch-log.js',
  'src/snowglobe.js',
  'src/ui.js',
  'src/main.js'
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeInlineScript(jsSource) {
  return jsSource.replace(/<\/(script)/gi, '<\\/$1');
}

function escapeInlineStyle(cssSource) {
  return cssSource.replace(/<\/(style)/gi, '<\\/$1');
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  return kb < 1024 ? `${kb.toFixed(1)} KB` : `${(kb / 1024).toFixed(2)} MB`;
}

function buildReadmeContent() {
  return `# FACTORY // Gingerbread Village — 3D Snow Globe

An interactive Three.js 3D snow globe and cozy builder sandbox framed inside a stark dark Factory AI engineering console. Orbit the glass dome, shake up a 1,280-snowflake 3D vortex, light hearths, inspect gingerbread architecture in CAD wireframe mode, and decorate the village at your own pace.

## Quick Start

- **Single-File Edition (Zero Setup):** Double-click \`gingerbread-village-standalone.html\` in any modern WebGL browser (Chrome, Safari, Firefox, Edge). All Three.js runtime code, procedural 3D assets, CSS tokens, and Web Audio synthesis are inlined into one offline file.
- **Modular Edition:** Double-click \`index.html\` (uses prebuilt \`dist/app.bundle.js\`) or serve this directory over HTTP (\`python3 -m http.server 8080\`).
- **Rebuild from Source:** Run \`npm install\` followed by \`node scripts/build.mjs\`.

## Cozy Sandbox Features

- **3D Snow Globe & Physics:** Machined obsidian pedestal with brushed Factory nameplate plaque, 16 pulsing telemetry LEDs, crystal glass dome (toggleable with \`V\`), sculpted snow terrain with frozen sugar-glass pond, and 1,280 3D snowflakes reacting to snow-globe shakes (\`SPACE\`).
- **6 Handcrafted Hero Buildings:**
  - \`BLDG-01\` **Droid HQ · Main Bakery** — Steep A-frame hall, twin frosting spires, spinning peppermint gear medallion.
  - \`BLDG-02\` **Frosting Foundry** — Sawtooth bakery workshop, rotating peppermint waterwheel, twin frosted icing silos.
  - \`BLDG-03\` **Gumdrop Observatory** — Spiced-cookie tower, scalloped royal-icing dome cupola, rotating candy-glass telescope & beacon.
  - \`BLDG-04\` **Cocoa Cottage** — Alpine chalet with pretzel-timber window grilles, marshmallow chimney, and candy-cane porch.
  - \`BLDG-05\` **Peppermint Gatehouse** — Twin watch-turrets bridged by a sweeping striped candy-cane archway and hanging lantern.
  - \`BLDG-06\` **Sugar-Pine Mill** — Tapered gingerbread windmill tower with 4 rotating frosted wafer-cookie sails.
- **12 Craftable 3D Builder Pieces:** Houses (\`Ginger Cottage\`, \`Cookie Tower\`, \`Candy Chalet\`, \`Cocoa Stall\`), Candy & Trees (\`Frosted Pine\`, \`Candy Cane\`, \`Peppermint Swirl\`, \`Gumdrop Cluster\`), and Lights & Life (\`Peppermint Lamp\`, \`Droid Snowman\`, \`Factory Droid\`, \`Marshmallow Brazier\`) with rotate (\`R\`), scale (\`S\`), eraser (\`E\`), undo (\`Ctrl+Z\`), starter presets, and \`localStorage\` persistence.
- **6 Cozy Milestones & Crown Rewards:** Completing all 6 stress-free cozy milestones unlocks the **Golden Sugar-Star Crown** atop Droid HQ and the orbiting **Candy Express Hover-Sleigh**.
- **Pure Procedural Web Audio (\`M\`):** Zero external sound files — synthesized celesta chimes, snow-globe glass swirl, chimney hearth puffs, royal-icing sparkles, camera shutter, and droid parade fanfare.

## Keyboard Shortcuts

- \`SPACE\` — Shake the 3D snow globe
- \`1\` / \`2\` — Switch between Inspect and Build modes
- \`G\` — Toggle Blueprint CAD wireframe overlay
- \`V\` — Toggle crystal glass dome visibility
- \`R\` / \`S\` — Rotate (30°) / Cycle scale of placement ghost
- \`E\` / \`Ctrl+Z\` — Toggle Eraser / Undo last placement
- \`P\` — Export PNG snapshot
- \`M\` / \`ESC\` — Toggle procedural audio / Close inspector

## Project Structure

- \`index.html\` — Factory console shell and 3D snow globe stage
- \`src/tokens.css\`, \`src/styles.css\` — Factory monochrome + Signal Orange / Metric Green design system
- \`src/state.js\` — Shared globe constants, terrain heightfield, catalog, presets, milestones, and persistence
- \`src/assets3d.js\` — Procedural Three.js CanvasTextures, pedestal/dome, 6 hero buildings, 12 sandbox pieces, 3D droids, and crown rewards
- \`src/snowglobe.js\` — Three.js WebGL scene, orbit camera, lighting moods, 3D snowfall physics, raycasting, and placement ghost
- \`src/audio.js\` — Procedural Web Audio winter-engineering synthesizer
- \`src/dispatch-log.js\` — Monospace terminal activity feed and interactive CLI command chips
- \`src/ui.js\`, \`src/main.js\` — Inspector dispatch card, builder dock, telemetry strip, manifest table, and application bootstrap
- \`scripts/build.mjs\` — esbuild IIFE bundler, single-file HTML inliner, and ZIP archive packager
`;
}

function buildStandaloneHtml(indexHtml, cssMap, bundleJs) {
  let html = indexHtml;

  for (const relPath of CSS_FILES) {
    const cssText = escapeInlineStyle(cssMap.get(relPath));
    const re = new RegExp(
      `<link\\b[^>]*href=["'](?:\\.\\/)?${escapeRegExp(relPath)}["'][^>]*\\/?>`,
      'i'
    );
    if (re.test(html)) {
      html = html.replace(
        re,
        () => `<style data-source="${relPath}">\n${cssText}\n</style>`
      );
    } else {
      html = html.replace(
        /<\/head>/i,
        () => `<style data-source="${relPath}">\n${cssText}\n</style>\n</head>`
      );
    }
  }

  const safeBundle = escapeInlineScript(bundleJs);
  const scriptRe = /<script\b[^>]*src=["'](?:\.\/)?dist\/app\.bundle\.js["'][^>]*>\s*<\/script>/i;
  if (scriptRe.test(html)) {
    html = html.replace(
      scriptRe,
      () => `<script data-source="dist/app.bundle.js">\n${safeBundle}\n</script>`
    );
  } else {
    html = html.replace(
      /<\/body>/i,
      () => `<script data-source="dist/app.bundle.js">\n${safeBundle}\n</script>\n</body>`
    );
  }

  const leftover = html.match(/(?:href|src)=["'](?:\.\/)?(?:src|dist)\/[^"']+["']/i);
  if (leftover) {
    throw new Error(`Standalone HTML still references external local asset: ${leftover[0]}`);
  }

  const stamp = new Date().toISOString();
  const banner = `<!-- FACTORY // Gingerbread Village 3D Snow Globe — Standalone Single-File Bundle (${stamp}) -->\n`;
  if (/^<!DOCTYPE html>/i.test(html)) {
    html = html.replace(/^<!DOCTYPE html>\s*/i, `<!DOCTYPE html>\n${banner}`);
  } else {
    html = banner + html;
  }
  return html;
}

// Pure-Node standard ZIP archive builder (fallback when system `zip` binary is unavailable)
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function collectFilesRecursive(dir, baseDir) {
  const out = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFilesRecursive(full, baseDir));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, full).split(path.sep).join('/');
      out.push({ full, rel });
    }
  }
  return out;
}

function writeZipPureNode(sourceRootDir, outputZipPath) {
  const files = collectFilesRecursive(sourceRootDir, sourceRootDir);
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    (Math.floor(now.getSeconds() / 2) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  for (const file of files) {
    const nameBuf = Buffer.from(file.rel, 'utf8');
    const rawData = fs.readFileSync(file.full);
    const compressed = zlib.deflateRawSync(rawData, { level: 9 });
    const useDeflate = compressed.length < rawData.length;
    const payload = useDeflate ? compressed : rawData;
    const method = useDeflate ? 8 : 0;
    const checksum = crc32(rawData);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    localParts.push(localHeader, nameBuf, payload);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    centralParts.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.writeFileSync(outputZipPath, Buffer.concat([...localParts, centralDirBuf, eocd]));
}

function createZipArchive(stagingRoot, folderName, outputZipPath) {
  if (fs.existsSync(outputZipPath)) {
    fs.unlinkSync(outputZipPath);
  }
  try {
    execFileSync('zip', ['-qr', outputZipPath, folderName], {
      cwd: stagingRoot,
      stdio: 'pipe'
    });
    return 'zip-cli';
  } catch (_err) {
    writeZipPureNode(stagingRoot, outputZipPath);
    return 'node-zlib';
  }
}

async function main() {
  const bundleOnly = process.argv.includes('--bundle-only');
  const entryPath = path.join(ROOT_DIR, 'src/main.js');
  const indexHtmlPath = path.join(ROOT_DIR, 'index.html');

  const required = [entryPath, indexHtmlPath, ...CSS_FILES.map((f) => path.join(ROOT_DIR, f))];
  const missing = required.filter((p) => !fs.existsSync(p));
  if (missing.length > 0) {
    console.error('Build aborted — missing required input files:');
    for (const m of missing) {
      console.error(`  - ${path.relative(ROOT_DIR, m)}`);
    }
    process.exit(1);
  }

  fs.mkdirSync(DIST_DIR, { recursive: true });

  // 1. Bundle ES modules + Three.js into dist/app.bundle.js (IIFE, minified)
  await esbuild.build({
    entryPoints: [entryPath],
    bundle: true,
    format: 'iife',
    minify: true,
    target: ['es2020'],
    outfile: BUNDLE_OUT,
    legalComments: 'none'
  });

  const bundleSize = fs.statSync(BUNDLE_OUT).size;
  if (bundleOnly) {
    console.log(`Built dist/app.bundle.js (${formatSize(bundleSize)})`);
    return;
  }

  // 2. Build self-contained single-file standalone HTML
  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const cssMap = new Map(
    CSS_FILES.map((rel) => [rel, fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8')])
  );
  const bundleJs = fs.readFileSync(BUNDLE_OUT, 'utf8');
  const standaloneHtml = buildStandaloneHtml(indexHtml, cssMap, bundleJs);
  fs.writeFileSync(STANDALONE_OUT, standaloneHtml, 'utf8');

  // 3. Ensure README.md exists at project root without overwriting a customized README
  const readmePath = path.join(ROOT_DIR, 'README.md');
  if (!fs.existsSync(readmePath)) {
    fs.writeFileSync(readmePath, buildReadmeContent(), 'utf8');
  }

  // 4. Stage clean deliverable folder (strictly excluding node_modules) and build ZIP
  const stageDir = path.join(STAGING_ROOT, PACKAGE_FOLDER);
  let zipEngine = 'unknown';

  try {
    fs.rmSync(STAGING_ROOT, { recursive: true, force: true });
    fs.mkdirSync(path.join(stageDir, 'src'), { recursive: true });
    fs.mkdirSync(path.join(stageDir, 'dist'), { recursive: true });
    fs.mkdirSync(path.join(stageDir, 'scripts'), { recursive: true });

    fs.copyFileSync(indexHtmlPath, path.join(stageDir, 'index.html'));
    fs.copyFileSync(readmePath, path.join(stageDir, 'README.md'));
    if (fs.existsSync(path.join(ROOT_DIR, 'package.json'))) {
      fs.copyFileSync(path.join(ROOT_DIR, 'package.json'), path.join(stageDir, 'package.json'));
    }
    fs.copyFileSync(path.join(ROOT_DIR, 'scripts/build.mjs'), path.join(stageDir, 'scripts/build.mjs'));
    fs.copyFileSync(BUNDLE_OUT, path.join(stageDir, 'dist/app.bundle.js'));
    fs.copyFileSync(STANDALONE_OUT, path.join(stageDir, STANDALONE_NAME));

    for (const rel of MODULAR_SRC_FILES) {
      const full = path.join(ROOT_DIR, rel);
      if (fs.existsSync(full)) {
        fs.copyFileSync(full, path.join(stageDir, rel));
      }
    }

    zipEngine = createZipArchive(STAGING_ROOT, PACKAGE_FOLDER, ZIP_OUT);
  } finally {
    fs.rmSync(STAGING_ROOT, { recursive: true, force: true });
  }

  const standaloneSize = fs.statSync(STANDALONE_OUT).size;
  const zipSize = fs.statSync(ZIP_OUT).size;

  console.log('FACTORY // Gingerbread Village 3D Snow Globe — Build & Package Complete');
  console.log(`  Bundle     : dist/app.bundle.js (${formatSize(bundleSize)})`);
  console.log(`  Standalone : dist/${STANDALONE_NAME} (${formatSize(standaloneSize)})`);
  console.log(`  README     : README.md`);
  console.log(`  Archive    : dist/${ZIP_NAME} (${formatSize(zipSize)}, engine: ${zipEngine})`);
}

main().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});

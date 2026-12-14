#!/usr/bin/env node
// motion-mode direction catalogue + plan checker.
//
//   node motion.mjs list [--tier style|recipe] [--render css|canvas|webgl] [--grep <text>]
//   node motion.mjs show <id>                  → the full card as JSON
//   node motion.mjs check <plan.json>          → validate a film plan (exit 1 on errors)
//   node motion.mjs init <dir> --direction <id> → write plan.json + index.html starter
//   node motion.mjs fonts <plan.json> <dir>    → optional: subset Google Fonts into <dir>/assets/fonts
//
// No dependencies. Node >= 22 (uses fetch for `fonts` only).
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const library = JSON.parse(await readFile(path.join(here, '../directions/catalog.json'), 'utf8'));
const byId = new Map(library.directions.map(d => [d.id, d]));
const HEX = /^#[0-9A-Fa-f]{6}$/;
const LIMITS = { headline: 48, body: 140, scenes: 8 };
const CANVAS = {
  '1920x1080': { label: '16:9', w: 1920, h: 1080 },
  '1080x1920': { label: '9:16', w: 1080, h: 1920 },
  '1080x1350': { label: '4:5', w: 1080, h: 1350 },
  '1080x1080': { label: '1:1', w: 1080, h: 1080 },
};
const FPS = [24, 25, 30, 60];

const [command, ...args] = process.argv.slice(2);
const fail = message => { console.error(message); process.exit(1); };
const flag = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at === -1 ? fallback : (args[at + 1] ?? true);
};
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));

// ---------------------------------------------------------------- plan checking
export function checkPlan(plan) {
  const errors = [], warnings = [];
  const card = byId.get(plan.direction);
  if (!card) errors.push(`direction "${plan.direction}" is not in the catalogue; run: node motion.mjs list`);
  if (!plan.title || typeof plan.title !== 'string') errors.push('title is required: what the film is about, in the user\'s words');

  const canvas = plan.canvas || {};
  const size = `${canvas.w}x${canvas.h}`;
  if (!CANVAS[size]) errors.push(`canvas must be one of ${Object.keys(CANVAS).join(', ')} (got ${size})`);
  const fps = canvas.fps ?? 30;
  if (!FPS.includes(fps)) errors.push(`canvas.fps must be one of ${FPS.join(', ')}`);

  const beat = plan.beat;
  if (beat !== undefined && !(typeof beat === 'number' && beat >= 60 && beat <= 180)) errors.push('beat must be a BPM number between 60 and 180');

  if (!Array.isArray(plan.scenes) || plan.scenes.length < 2) errors.push('scenes needs at least 2 entries (something to open on, something to end on)');
  const scenes = Array.isArray(plan.scenes) ? plan.scenes : [];
  if (scenes.length > LIMITS.scenes) errors.push(`scenes has ${scenes.length} entries; keep it to ${LIMITS.scenes} or fewer — the film has to be read, not scrolled`);

  let total = 0;
  const ids = new Set();
  scenes.forEach((scene, index) => {
    const at = `scenes[${index}]`;
    if (!scene.id) errors.push(`${at}.id is required`);
    else if (ids.has(scene.id)) errors.push(`${at}.id "${scene.id}" is used twice`);
    else ids.add(scene.id);

    if (!(typeof scene.seconds === 'number' && Number.isFinite(scene.seconds) && scene.seconds >= 0.8 && scene.seconds <= 8)) {
      errors.push(`${at}.seconds must be a number between 0.8 and 8`);
    } else {
      total += scene.seconds;
      const words = `${scene.headline || ''} ${scene.body || ''}`.trim().split(/\s+/).filter(Boolean).length;
      const reading = 0.5 + 0.3 * words;
      if (reading > scene.seconds + 0.01) {
        errors.push(`${at} shows ${words} words and gets ${scene.seconds}s; reading that line needs about ${reading.toFixed(1)}s (0.5s + 0.3s per word)`);
      }
      if (beat) {
        const slot = 60 / beat / 2;
        const off = Math.abs((scene.seconds / slot) - Math.round(scene.seconds / slot));
        if (off > 0.12) warnings.push(`${at}.seconds ${scene.seconds}s does not land on a beat or half-beat at ${beat} BPM (${slot.toFixed(3)}s slots)`);
      }
    }

    if (!scene.headline) errors.push(`${at}.headline is required`);
    else if ([...scene.headline].length > LIMITS.headline) errors.push(`${at}.headline is ${[...scene.headline].length} characters; keep it within ${LIMITS.headline}`);
    if (scene.body && [...scene.body].length > LIMITS.body) errors.push(`${at}.body is longer than ${LIMITS.body} characters`);

    if (!scene.move || String(scene.move).trim().length < 6) {
      errors.push(`${at}.move is required: name what physically happens (a shape locks to the grid, a card presses down, letters give way)`);
    }

    if (scene.rule !== undefined) {
      if (card && card.tier !== 'style') errors.push(`${at}.rule only applies to a style card; recipe directions use their own Review lines`);
      else if (card && !(Number.isInteger(scene.rule) && scene.rule >= 1 && scene.rule <= 5)) errors.push(`${at}.rule must be 1–5 (a numbered rule on the ${card.name} card)`);
    }
  });

  if (plan.seconds !== undefined) {
    if (typeof plan.seconds !== 'number' || !Number.isFinite(plan.seconds)) errors.push('seconds must be a number');
    else if (Math.abs(plan.seconds - total) > 0.01) errors.push(`seconds is ${plan.seconds} but scenes add up to ${total}`);
  }
  if (total && (total < 6 || total > 60)) errors.push(`total length ${total}s is outside 6–60s`);

  if (card?.tier === 'style') {
    const allowed = new Set();
    for (const hex of stylePalette(card)) allowed.add(hex.toUpperCase());
    for (const [name, hex] of Object.entries(plan.brandColors || {})) {
      if (!HEX.test(hex)) errors.push(`brandColors.${name} must be a #RRGGBB hex`);
      else allowed.add(hex.toUpperCase());
    }
    for (const hex of plan.colors || []) {
      if (!HEX.test(hex)) errors.push(`colors entry ${hex} must be a #RRGGBB hex`);
      else if (!allowed.has(hex.toUpperCase())) errors.push(`colour ${hex} is not on the ${card.name} card or in brandColors`);
    }
    const ruled = new Set(scenes.map(s => s.rule).filter(Boolean));
    if (ruled.size < 2) warnings.push('fewer than two numbered rules are visible in the plan; the film may not read as this style');
    if (card.render === 'webgl') warnings.push(`${card.name} is a WebGL look; a Canvas/CSS composition can only approximate it. Say that to the user.`);
  } else {
    for (const hex of plan.colors || []) if (!HEX.test(hex)) errors.push(`colors entry ${hex} must be a #RRGGBB hex`);
    if ((plan.colors || []).length > 5) warnings.push(`${(plan.colors || []).length} colours are declared; ${card?.name || 'this direction'} reads better with at most four plus one accent`);
  }

  if (plan.delivery !== undefined && !['mp4', 'html'].includes(plan.delivery)) errors.push('delivery must be "mp4" or "html"');
  if (plan.delivery === 'mp4' && !hasBinary('ffmpeg')) warnings.push('delivery is mp4 but ffmpeg was not found on PATH; the composition still renders stills, the encode will not run');

  return { errors, warnings, total, card };
}

function stylePalette(card) {
  return (card.palette || []).map(c => c.hex);
}
function hasBinary(name) {
  const path = process.getBuiltinModule('node:path');
  const fs = process.getBuiltinModule('node:fs');
  for (const dir of (process.env.PATH || '').split(':')) {
    if (!dir) continue;
    try { if (fs.statSync(path.join(dir, name)).isFile()) return true; } catch {}
  }
  return false;
}

// ---------------------------------------------------------------- scaffolding
function starterPlan(card) {
  const palette = card?.tier === 'style' ? card.palette.map(c => c.hex) : ['#101014', '#F4F1EA', '#E0523C'];
  const headline = card?.tier === 'style' ? card.name : 'Your headline';
  return {
    direction: card.id,
    title: 'Untitled film',
    canvas: { w: 1920, h: 1080, fps: 30 },
    beat: 120,
    colors: palette,
    scenes: [
      { id: 'open', seconds: 2.5, headline, body: 'One line of context.', move: 'the headline arrives on the beat and locks to the grid', ...(card?.tier === 'style' ? { rule: 1 } : {}) },
      { id: 'body', seconds: 3, headline: 'What changes', body: 'Plain words only.', move: 'the first shape gives way to the second', ...(card?.tier === 'style' ? { rule: 2 } : {}) },
      { id: 'end', seconds: 2.5, headline: 'End card', body: 'Where to go.', move: 'everything settles; nothing moves for the last second', ...(card?.tier === 'style' ? { rule: 5 } : {}) },
    ],
    seconds: 8,
  };
}

const STARTER_HTML = (plan, card) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${plan.title}</title>
<style>
  /* Timing contract: every duration and easing resolves through these tokens. */
  :root {
    --beat: ${(60 / (plan.beat || 120)).toFixed(3)}s;
    --dur-quick: calc(var(--beat) / 4);
    --dur-move: calc(var(--beat) / 2);
    --dur-settle: calc(var(--beat) * 2);
    --ease-lock: cubic-bezier(.2, .9, .2, 1);
    --ease-out: cubic-bezier(.3, 0, .1, 1);
    ${(card?.tier === 'style' ? card.palette : [{ name: 'ground', hex: '#101014' }, { name: 'ink', hex: '#F4F1EA' }, { name: 'accent', hex: '#E0523C' }]).map(c => `--${c.name}: ${c.hex};`).join('\n    ')}
  }
  html, body { margin: 0; height: 100%; background: var(--ground); overflow: hidden; }
  #stage { position: absolute; inset: 0; color: var(--ink); font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  .scene { position: absolute; inset: 0; display: grid; place-content: center; gap: 24px; padding: 120px; opacity: 0; }
  h1 { margin: 0; font-size: 108px; line-height: 1.02; letter-spacing: -0.02em; max-width: 22ch; }
  p { margin: 0; font-size: 34px; opacity: .72; max-width: 40ch; }
</style>
</head>
<body>
<div id="stage">
${plan.scenes.map(s => `  <section class="scene" id="${s.id}"><h1>${s.headline}</h1>${s.body ? `<p>${s.body}</p>` : ''}</section>`).join('\n')}
</div>
<script>
// Deterministic timeline: state is a pure function of t, so a frame can be re-rendered exactly.
const scenes = ${JSON.stringify(plan.scenes.map(s => ({ id: s.id, seconds: s.seconds })))};
const stages = scenes.map(s => document.getElementById(s.id));
const total = scenes.reduce((sum, s) => sum + s.seconds, 0);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const clamp01 = x => Math.min(1, Math.max(0, x));

function seek(t) {
  let at = 0;
  scenes.forEach((scene, index) => {
    const local = (t - at) / scene.seconds;          // 0 → 1 across this scene
    const el = stages[index];
    const inP = clamp01(local / 0.35);               // enter over the first third
    const outP = clamp01((local - 0.85) / 0.15);     // leave in the last sixth
    el.style.opacity = String(index === scenes.length - 1
      ? easeOut(inP) * (1 - outP)
      : easeOut(inP) * (1 - outP));
    el.style.transform = 'translateY(' + (1 - easeOut(inP)) * 28 + 'px) scale(' + (0.985 + 0.015 * easeOut(inP)) + ')';
    at += scene.seconds;
  });
}

window.__MOTION__ = {
  duration: total,
  fps: ${plan.canvas.fps},
  ready: false,
  settled: Promise.resolve(),
  seek,
  play() {},
  pause() {},
  snap(t) { seek(t); return document.title; },
};

seek(0);
if (!window.__MOTION_RENDER__) {
  const start = performance.now();
  const tick = () => { seek(((performance.now() - start) / 1000) % total); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
document.fonts?.ready.then(() => { window.__MOTION__.ready = true; });
window.__MOTION__.ready = true;
</script>
</body>
</html>
`;

// ---------------------------------------------------------------- commands
if (command === 'list') {
  const tier = flag('tier');
  const render = flag('render');
  const grep = flag('grep');
  let rows = library.directions;
  if (tier) rows = rows.filter(d => d.tier === tier);
  if (render) rows = rows.filter(d => d.render === render);
  if (grep) {
    const needle = String(grep).toLowerCase();
    rows = rows.filter(d => `${d.id} ${d.name} ${d.zh || ''} ${d.idea || d.summary || ''}`.toLowerCase().includes(needle));
  }
  for (const d of rows) {
    const meta = d.tier === 'style' ? `${d.render.padEnd(6)}` : `${(d.kind || 'look').padEnd(6)}`;
    const line = d.tier === 'style' ? d.idea : (d.summary || '').slice(0, 110);
    console.log(`${d.id.padEnd(22)} ${d.tier.padEnd(6)} ${meta} ${d.name} · ${d.zh || ''} — ${line}`);
  }
  console.log(`\n${rows.length} direction(s). Read one with: node motion.mjs show <id>`);
} else if (command === 'show') {
  const d = byId.get(positional[0]);
  if (!d) fail(`unknown direction "${positional[0]}"; run: node motion.mjs list`);
  console.log(JSON.stringify(d, null, 2));
  const card = await readFile(path.join(here, '..', 'directions', d.path), 'utf8').catch(() => null);
  if (card) console.log('\n--- ' + d.path + ' ---\n' + card);
} else if (command === 'check') {
  if (!positional[0]) fail('usage: node motion.mjs check <plan.json>');
  const raw = await readFile(positional[0], 'utf8').catch(() => null);
  if (raw === null) fail(`no such plan: ${positional[0]} (write one with: node motion.mjs init <dir> --direction <id>)`);
  let plan;
  try { plan = JSON.parse(raw); } catch (e) { fail(`${positional[0]} is not valid JSON: ${e.message}`); }
  const { errors, warnings, total } = checkPlan(plan);
  for (const w of warnings) console.warn('warning: ' + w);
  if (errors.length) fail(errors.map(e => 'error: ' + e).join('\n'));
  console.log(`ok: ${total}s plan passes (${plan.direction}, ${(plan.canvas || {}).w}x${(plan.canvas || {}).h} @ ${(plan.canvas || {}).fps || 30}fps)`);
} else if (command === 'init') {
  const dir = positional[0];
  if (!dir) fail('usage: node motion.mjs init <dir> --direction <id>');
  const card = byId.get(flag('direction'));
  if (!card) fail(`unknown direction "${flag('direction')}"; run: node motion.mjs list`);
  const plan = starterPlan(card);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'plan.json'), JSON.stringify(plan, null, 2) + '\n');
  await writeFile(path.join(dir, 'index.html'), STARTER_HTML(plan, card));
  console.log(`wrote ${path.join(dir, 'plan.json')} and ${path.join(dir, 'index.html')} for ${card.name}`);
  console.log(`next: edit the copy, then node motion.mjs check ${path.join(dir, 'plan.json')}`);
} else if (command === 'fonts') {
  const [planPath, dir] = positional;
  if (!planPath || !dir) fail('usage: node motion.mjs fonts <plan.json> <project-dir>');
  const plan = JSON.parse(await readFile(planPath, 'utf8'));
  const card = byId.get(plan.direction);
  if (!card || card.tier !== 'style') fail('fonts only applies to a style card direction');
  const slug = family => family.replace(/\s+/g, '+');
  const out = path.join(dir, 'assets/fonts');
  await mkdir(out, { recursive: true });
  const faces = [];
  for (const [slot, spec] of Object.entries(card.type || {})) {
    const name = /^([A-Za-z][A-Za-z ]*?)(?=\s+\d|\s*,|\s*\(|$)/.exec(spec.trim())?.[1]?.trim();
    const weight = Number(/\b([1-9]00)\b/.exec(spec)?.[1] || 400);
    if (!name) continue;
    const url = `https://fonts.googleapis.com/css2?family=${slug(name)}:wght@${weight}&display=block`;
    const css = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 AppleWebKit/537.36 Chrome/124 Safari/537.36' } })
      .then(r => (r.ok ? r.text() : null)).catch(() => null);
    const src = css && /url\((https:[^)]+)\)/.exec(css)?.[1];
    if (!src) { console.warn(`warning: ${slot} (${name}) not available from Google Fonts; the composition keeps its system fallback`); continue; }
    const bytes = Buffer.from(await (await fetch(src)).arrayBuffer());
    if (bytes.subarray(0, 4).toString('latin1') !== 'wOF2') { console.warn(`warning: ${name} did not return WOFF2`); continue; }
    const file = `${name.replace(/\s+/g, '-')}-${weight}.woff2`;
    await writeFile(path.join(out, file), bytes);
    faces.push(`@font-face{font-family:'${name}';font-weight:${weight};font-display:block;src:url('assets/fonts/${file}') format('woff2')}`);
  }
  await writeFile(path.join(dir, 'fonts.css'), faces.join('\n') + '\n');
  console.log(faces.length ? `wrote ${faces.length} @font-face rules to ${path.join(dir, 'fonts.css')}` : 'no faces written; keep the system font stack and say so');
} else {
  fail('usage: node motion.mjs list | show <id> | check <plan.json> | init <dir> --direction <id> | fonts <plan.json> <dir>');
}

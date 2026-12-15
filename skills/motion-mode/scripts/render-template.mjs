#!/usr/bin/env node
/**
 * Render an OpenMotion / HyperFrames template to video.
 *
 * The official runtime contract is not `window.__MOTION__` — a HyperFrames
 * composition registers paused gsap timelines on `window.__timelines`, and its
 * scenes hang off `data-composition-src` attributes that a player has to fetch
 * and mount. This drives exactly that contract:
 *
 *   1. serve the template directory over http (file:// cannot fetch its scenes)
 *   2. mount every `data-composition-src`, then wait for `window.__timelines`
 *   3. seek every timeline by its own local time, screenshot, encode
 *
 *   node render-template.mjs --template <dir> --out film.mp4 [--fps 24] [--seconds 6]
 *   node render-template.mjs --id product-promo --out film.mp4
 *
 * Requires Node >= 22 (built-in WebSocket) and ffmpeg for the encode.
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const argv = process.argv.slice(2);
const flag = (name, fallback = null) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return fallback;
  const v = argv[i + 1];
  return v && !v.startsWith('--') ? v : true;
};
const die = message => {
  console.error(`render-template: ${message}`);
  process.exit(1);
};

const root = path.resolve(import.meta.dirname, '../../..');
const libraryDir = path.join(root, 'corpus/openmotion/template-library');

let template = flag('template', null);
const id = flag('id', null);
if (!template && id) {
  template = path.join(libraryDir, String(id));
  if (!(await stat(template).catch(() => null))) die(`no template "${id}" in ${path.relative(root, libraryDir)}`);
}
if (!template) die('pass --template <dir> or --id <template-library id>');
template = path.resolve(String(template));
const entry = path.join(template, 'index.html');
if (!(await stat(entry).catch(() => null))) die(`no index.html in ${template}`);

const out = path.resolve(String(flag('out', path.join(template, 'out.mp4'))));
const fpsOverride = Number(flag('fps', 0)) || 0;
const secondsOverride = Number(flag('seconds', 0)) || 0;
const stills = String(flag('still', '') || '').split(',').map(s => s.trim()).filter(Boolean).map(Number);

let item = {};
try { item = JSON.parse(await readFile(path.join(template, 'registry-item.json'), 'utf8')); } catch {}

// ---------------------------------------------------------------- browser
const candidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge', '/opt/google/chrome/chrome',
].filter(Boolean);
let chrome = null;
for (const candidate of candidates) {
  if (await stat(candidate).catch(() => null)) { chrome = candidate; break; }
}
if (!chrome) die('no Chrome/Chromium found; set CHROME_PATH');

class Cdp {
  constructor(ws) {
    this.ws = ws; this.next = 1; this.pending = new Map();
    ws.addEventListener('message', event => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = this.next++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------------------------------------------------------------- static server
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.mp4': 'video/mp4',
};
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  const target = path.join(template, decodeURIComponent(url.pathname));
  if (!target.startsWith(template)) { res.writeHead(403).end(); return; }
  try {
    const st = await stat(target);
    if (st.isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream' });
    createReadStream(target).pipe(res);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

await mkdir(path.dirname(out), { recursive: true });
const framesDir = await mkdtemp(path.join(tmpdir(), 'motion-template-frames-'));
const profile = await mkdtemp(path.join(tmpdir(), 'motion-template-chrome-'));

const child = spawn(chrome, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-gpu',
  '--disable-dev-shm-usage', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--autoplay-policy=no-user-gesture-required', '--window-size=1920,1080', 'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  let buffer = '';
  const timer = setTimeout(() => reject(new Error('the browser did not open a DevTools port within 20s')), 20000);
  child.stderr.on('data', chunk => {
    buffer += chunk.toString();
    const match = /DevTools listening on (ws:\/\/\S+)/.exec(buffer);
    if (match) { clearTimeout(timer); resolve(match[1]); }
  });
  child.on('exit', code => reject(new Error(`browser exited early (${code}): ${buffer.slice(-400)}`)));
});

const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
const cdp = new Cdp(ws);
const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
const send = (method, params) => cdp.send(method, params, sessionId);

const shutdown = async code => {
  try { child.kill('SIGKILL'); } catch {}
  server.close();
  await rm(framesDir, { recursive: true, force: true }).catch(() => {});
  await rm(profile, { recursive: true, force: true }).catch(() => {});
  process.exit(code);
};

await send('Page.enable');
await send('Runtime.enable');

async function evaluate(expression, awaitPromise = true) {
  const result = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
  if (result.exceptionDetails) {
    die(`${expression.slice(0, 80)}… threw: ${result.exceptionDetails.exception?.description || result.exceptionDetails.text}`);
  }
  return result.result?.value;
}

const [width, height] = (item.dimensions && item.dimensions.width && item.dimensions.height)
  ? [item.dimensions.width, item.dimensions.height]
  : [1920, 1080];
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });

await send('Page.navigate', { url: `${origin}/index.html` });
await sleep(1200);

// Mount every scene the player would have mounted, then publish a seek shim.
const mounted = await evaluate(`(async () => {
  const scenes = [...document.querySelectorAll('[data-composition-src]')];
  const report = [];
  for (const el of scenes) {
    const src = el.getAttribute('data-composition-src');
    try {
      const html = await (await fetch(src)).text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const tpl = doc.querySelector('template');
      const markup = tpl ? tpl.innerHTML : doc.body.innerHTML;
      el.innerHTML = markup;
      // Inline scripts do not run when injected as markup — run them by hand,
      // which is what registers each scene's timeline on window.__timelines.
      for (const script of [...el.querySelectorAll('script')]) {
        const code = script.textContent;
        script.remove();
        if (code.trim()) new Function(code)();
      }
      report.push({ src, ok: true });
    } catch (error) {
      report.push({ src, ok: false, error: String(error && error.message || error) });
    }
  }
  return report;
})()`);

for (let attempt = 0; attempt < 100; attempt++) {
  const ready = await evaluate('!!(window.gsap && window.__timelines && Object.keys(window.__timelines).length)');
  if (ready) break;
  await sleep(100);
}
const timelines = await evaluate('Object.keys(window.__timelines || {})');
if (!timelines || !timelines.length) die('the template registered no window.__timelines — it may need its own player, see docs');
const mountedOk = mounted.filter(m => m.ok).length;
if (mounted.some(m => !m.ok)) console.error(`mounted ${mountedOk}/${mounted.length} scenes: ${JSON.stringify(mounted.filter(m => !m.ok))}`);

const declared = Number(item.duration) || Number(await evaluate('(() => { const m = document.querySelector("[data-composition-id=main]"); return m && Number(m.getAttribute("data-duration")); })()')) || 0;
const duration = secondsOverride > 0 ? secondsOverride : declared;
if (!(duration > 0)) die('the template declares no duration; pass --seconds');
const fps = fpsOverride > 0 ? fpsOverride : 30;

// Each timeline runs on its own clock: t minus the composition's data-start.
await evaluate(`(() => {
  const starts = {};
  for (const el of document.querySelectorAll('[data-composition-id]')) {
    starts[el.getAttribute('data-composition-id')] = Number(el.getAttribute('data-start') || 0);
  }
  window.__MOTION__ = {
    duration: ${duration}, fps: ${fps}, ready: true,
    settled: Promise.resolve(),
    seek(t) {
      for (const [name, tl] of Object.entries(window.__timelines || {})) {
        const start = starts[name] ?? (name === 'main' ? 0 : 0);
        const local = Math.min(Math.max(0, t - start), Math.max(0, t));
        try { tl.seek(local); } catch {}
      }
      for (const [name, tl] of Object.entries(window.__timelines || {})) {
        try { if (typeof tl.progress === 'function' && tl.paused && !tl._motionSynced) tl._motionSynced = true; } catch {}
      }
      return true;
    },
  };
})()`);

async function capture(file) {
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, fromSurface: true });
  await writeFile(file, Buffer.from(shot.data, 'base64'));
}

const summary = { template: path.relative(process.cwd(), template), out, duration, fps, size: `${width}x${height}`, timelines, scenes: `${mountedOk}/${mounted.length}` };

if (stills.length) {
  for (const t of stills) {
    await evaluate(`window.__MOTION__.seek(${t})`);
    await evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))');
    const file = path.join(path.dirname(out), `still-${String(t).replace('.', '_')}.jpg`);
    await capture(file);
  }
  console.log(JSON.stringify({ ...summary, stills }, null, 2));
  await shutdown(0);
}

const count = Math.max(1, Math.round(duration * fps));
for (let i = 0; i < count; i++) {
  await evaluate(`window.__MOTION__.seek(${i / fps})`);
  await evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))');
  await capture(path.join(framesDir, `f${String(i).padStart(5, '0')}.jpg`));
  if (i % 60 === 0) process.stderr.write(`\r  frame ${i + 1}/${count}`);
}
process.stderr.write('\n');

const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const encode = spawn(ffmpeg, [
  '-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(framesDir, 'f%05d.jpg'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out,
], { stdio: 'inherit' });
const code = await new Promise(resolve => encode.on('exit', resolve));
if (code !== 0) die(`ffmpeg exited ${code}; frames are in ${framesDir}`);
summary.bytes = (await stat(out)).size;
console.log(JSON.stringify(summary, null, 2));
await shutdown(0);

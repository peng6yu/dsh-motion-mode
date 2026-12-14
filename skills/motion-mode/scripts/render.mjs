#!/usr/bin/env node
// motion-mode renderer: a deterministic frame-by-frame capture of one HTML composition.
//
//   node render.mjs <composition.html> [options]
//     --out <dir>          output directory (default ./motion-out)
//     --seconds <n>        override the composition's __MOTION__.duration
//     --fps <n>            override the composition's frame rate (default: __MOTION__.fps or 30)
//     --size <WxH>         override the viewport (default: the document's own box, 1920x1080)
//     --stills <t,t,...>   capture only the named times (seconds), no video
//     --crf <n>            x264 quality (default 18)
//     --keep-frames        keep the captured frame sequence next to the video
//     --chrome <path>      browser binary (default: probe CHROME_PATH, then known paths)
//
// The composition must expose window.__MOTION__ = { duration, fps, ready, seek(t), settled }.
// Every frame is produced by seek(t) alone, so a re-render of the same file gives the same bytes.
// Requires Node >= 22 (built-in WebSocket) and ffmpeg on PATH for the video step.
import { spawn } from 'node:child_process';
import { mkdir, writeFile, copyFile, rm, readdir } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const composition = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const flag = (name, fallback = undefined) => {
  const at = args.indexOf(`--${name}`);
  if (at === -1) return fallback;
  const value = args[at + 1];
  return value === undefined || value.startsWith('--') ? true : value;
};
const die = msg => { console.error('render: ' + msg); process.exit(1); };

if (!composition) die('usage: node render.mjs <composition.html> [--out dir] [--stills 1,3,5] [--fps 30]');
if (flag('help')) die('see the header of scripts/render.mjs');

const outDir = path.resolve(String(flag('out', 'motion-out')));
const stills = String(flag('stills', '')).split(',').map(s => s.trim()).filter(Boolean).map(Number).filter(n => Number.isFinite(n) && n >= 0);
const fpsOverride = Number(flag('fps', NaN));
const secondsOverride = Number(flag('seconds', NaN));
const crf = Number(flag('crf', 18));
const keepFrames = flag('keep-frames', false) === true;
const sizeArg = String(flag('size', ''));
const size = /^(\d+)x(\d+)$/.exec(sizeArg || '');
const chromePath = String(flag('chrome', process.env.CHROME_PATH || ''));

const CANDIDATES = [
  chromePath, process.env.CHROME_PATH,
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge', '/usr/bin/microsoft-edge-stable',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
].filter(Boolean);

async function findChrome() {
  const fs = process.getBuiltinModule('node:fs');
  for (const candidate of CANDIDATES) {
    try { if (fs.statSync(candidate).isFile()) return candidate; } catch {}
  }
  die('no Chrome/Chromium found; pass --chrome <path> or set CHROME_PATH');
}

// ---------------------------------------------------------------- CDP client
class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.next = 1;
    this.pending = new Map();
    this.listeners = new Set();
    ws.addEventListener('message', event => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else resolve(msg.result);
        return;
      }
      for (const listener of this.listeners) listener(msg);
    });
  }
  send(method, params = {}, sessionId) {
    const id = this.next++;
    const payload = { id, method, params };
    if (sessionId) payload.sessionId = sessionId;
    this.ws.send(JSON.stringify(payload));
    return new Promise((resolve, reject) => this.pending.set(id, { resolve, reject }));
  }
  on(listener) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------------------------------------------------------------- main
const chrome = await findChrome();
await mkdir(outDir, { recursive: true });
const framesDir = path.join(outDir, 'frames');
await rm(framesDir, { recursive: true, force: true });
await mkdir(framesDir, { recursive: true });

const profile = path.join(os.tmpdir(), `motion-mode-chrome-${process.pid}`);
const child = spawn(chrome, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-gpu',
  '--disable-dev-shm-usage', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required',
  '--window-size=1920,1080',
  'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe'] });

const wsUrl = await new Promise((resolve, reject) => {
  let buffer = '';
  const timer = setTimeout(() => reject(new Error('the browser did not open a DevTools port within 20s')), 20000);
  child.stderr.on('data', chunk => {
    buffer += chunk.toString();
    const match = /DevTools listening on (ws:\/\/\S+)/.exec(buffer);
    if (match) { clearTimeout(timer); resolve(match[1]); }
  });
  child.on('exit', code => reject(new Error(`browser exited early (code ${code}): ${buffer.slice(-400)}`)));
});

const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve); ws.addEventListener('error', reject); });
const cdp = new Cdp(ws);

const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
const send = (method, params) => cdp.send(method, params, sessionId);

await send('Page.enable');
await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.__MOTION_RENDER__ = true;\n' });

const url = pathToFileURL(path.resolve(composition)).href;
await send('Page.navigate', { url });

async function evaluate(expression, awaitPromise = true) {
  const result = await send('Runtime.evaluate', { expression, awaitPromise, returnByValue: true });
  if (result.exceptionDetails) {
    die(`${expression} threw: ${result.exceptionDetails.exception?.description || result.exceptionDetails.text}`);
  }
  return result.result?.value;
}

// Wait for the composition's own contract, not for the load event: fonts and first layout decide it.
let contract = null;
for (let attempt = 0; attempt < 200; attempt++) {
  contract = await evaluate(`(() => window.__MOTION__ ? { duration: window.__MOTION__.duration, fps: window.__MOTION__.fps, ready: window.__MOTION__.ready === true, seek: typeof window.__MOTION__.seek } : null)()`).catch(() => null);
  if (contract && contract.ready && contract.seek === 'function') break;
  await sleep(100);
  contract = null;
}
if (!contract) {
  die('the page has no ready window.__MOTION__ (duration, fps, seek(t)) — see references/timing-contract.md');
}
await evaluate('document.fonts ? document.fonts.ready.then(() => true) : true');

const duration = Number.isFinite(secondsOverride) && secondsOverride > 0 ? secondsOverride : Number(contract.duration);
if (!(duration > 0)) die('the composition declares no positive duration');
const fps = Number.isFinite(fpsOverride) && fpsOverride > 0 ? fpsOverride : (Number(contract.fps) || 30);

const [width, height] = size ? [Number(size[1]), Number(size[2])] : [1920, 1080];
await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
await sleep(150);

async function capture(timeSeconds, file) {
  await evaluate(`(async () => {
    window.__MOTION__.seek(${timeSeconds});
    await window.__MOTION__.settled;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    return true;
  })()`);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, captureBeyondViewport: false, fromSurface: true });
  await writeFile(file, Buffer.from(shot.data, 'base64'));
}

const summary = { composition: path.resolve(composition), outDir, duration, fps, size: `${width}x${height}`, files: [] };

if (stills.length) {
  for (const t of stills) {
    const file = path.join(outDir, `still-${String(t).replace('.', '_')}.jpg`);
    await capture(Math.min(t, Math.max(0, duration - 1 / fps)), file);
    summary.files.push(file);
  }
  console.log(JSON.stringify(summary, null, 2));
  await shutdown(0);
}

const count = Math.max(1, Math.round(duration * fps));
for (let index = 0; index < count; index++) {
  const file = path.join(framesDir, `${String(index).padStart(5, '0')}.jpg`);
  await capture(index / fps, file);
  if (index % 30 === 0) process.stderr.write(`\rframes ${index + 1}/${count}`);
}
process.stderr.write(`\rframes ${count}/${count}\n`);

const video = path.join(outDir, 'film.mp4');
const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const encode = spawn(ffmpeg, [
  '-y', '-loglevel', 'error',
  '-framerate', String(fps),
  '-i', path.join(framesDir, '%05d.jpg'),
  '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf),
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
  video,
], { stdio: ['ignore', 'inherit', 'inherit'] });
const code = await new Promise(resolve => encode.on('exit', resolve));
if (code !== 0) die(`ffmpeg exited ${code}; frames are still in ${framesDir}`);

// The poster is a SETTLED frame, not a moving one: the default is the last frame
// of the film, which every film's end card hold guarantees is at rest. A fixed
// fraction (35%) used to land mid-move on anything whose turn came early.
const poster = path.join(outDir, 'poster.jpg');
const posterAt = flag('poster') != null ? Math.min(count - 1, Math.max(0, Math.round(Number(flag('poster')) * fps)))
                                        : count - 1;
const at = posterAt;
await copyFile(path.join(framesDir, `${String(at).padStart(5, '0')}.jpg`), poster);
summary.files.push(video, poster);

const contact = path.join(outDir, 'contact.jpg');
const tiles = await new Promise(resolve => {
  const proc = spawn(ffmpeg, [
    '-y', '-loglevel', 'error', '-i', video,
    '-vf', `fps=${(12 / duration).toFixed(6)},scale=480:-2,tile=4x3`,
    '-frames:v', '1', contact,
  ], { stdio: ['ignore', 'ignore', 'inherit'] });
  proc.on('exit', resolve);
});
if (tiles !== 0) console.warn('render: contact sheet failed; the video and poster are still valid');
else summary.files.push(contact);

if (!keepFrames) await rm(framesDir, { recursive: true, force: true });
else summary.files.push(framesDir);

console.log(JSON.stringify(summary, null, 2));
await shutdown(0);

async function shutdown(codeValue) {
  try { ws.close(); } catch {}
  child.kill('SIGKILL');
  await rm(profile, { recursive: true, force: true }).catch(() => {});
  process.exit(codeValue);
}

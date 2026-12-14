# The timing contract

The renderer does not record a screen. It asks the composition for a specific
moment, waits for that moment to be painted, and photographs it. Everything in
this file exists so that answer is the same every time, on any machine, at any
speed.

## What the page must expose

```js
window.__MOTION__ = {
  duration: 8.0,        // seconds, plan.seconds
  fps: 30,              // the rate the plan asked for
  ready: false,         // true once fonts are loaded and the first frame is painted
  settled: Promise.resolve(),  // resolves when this frame's work is done
  seek(t) { /* paint the film at t seconds — no timers, no rAF */ },
  play() {},            // optional: interactive preview when a human opens the file
  pause() {},
};
```

Rules:

- `seek(t)` must be **idempotent and absolute**. It receives a time in seconds
  and paints that time. It never accumulates deltas, never reads `Date.now()`,
  never schedules work for later.
- `seek(t)` must be **synchronous where it matters**: mutate styles, canvas
  pixels and CSS custom properties, then return. If a move needs an async step
  (an image decode, a font), finish it before setting `ready = true`, not inside
  `seek`.
- `ready` becomes `true` only after `document.fonts.ready` and after `seek(0)`
  has painted. The renderer polls `ready` for up to 20 s and refuses to render a
  page without it.
- `settled` is for pixel work that lands after style mutation (a canvas filter,
  a `backdrop-filter` re-composite). Return `Promise.resolve()` when there is
  none. The renderer awaits it, then two `requestAnimationFrame`s.
- `duration` and `fps` are read from the page; CLI flags `--seconds` and `--fps`
  override them.

## The no-autoplay flag

The renderer injects `window.__MOTION_RENDER__ = true` before any of the page's
own scripts run. The page must honour it:

```js
if (!window.__MOTION_RENDER__) {
  // interactive preview only: scrub while a human watches
  const start = performance.now();
  const tick = () => { seek(((performance.now() - start) / 1000) % duration); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
```

Without this, the page keeps its own clock running while the renderer waits for
the compositor, and frames come out one move behind the timestamp — the failure
looks like "the render is subtly out of sync" and is impossible to debug from
the video alone.

## Determinism checklist

| forbidden | why | instead |
|---|---|---|
| `Math.random()` | different every run | a seeded PRNG, or fixed offsets per element |
| `Date.now()` / `performance.now()` inside a move | phase drifts with machine speed | `t` is the only input |
| CSS `transition` / `animation` between frames | they keep running after `seek` returns | compute the value in `seek` and set it |
| network, CDN fonts, remote images | the render must work offline | system stack, or fonts subset into the project |
| `requestAnimationFrame` inside `seek` | paints after the screenshot | paint synchronously |
| video / GIF embeds with their own clock | cannot be seeked deterministically | draw frames yourself, or use a numbered still sequence |
| `getBoundingClientRect()` mid-render for layout decisions | reflows and non-determinism | measure once at `ready`, cache |

A seeded PRNG, if the film needs scatter:

```js
const mulberry32 = seed => () => {
  seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rand = mulberry32(1337);   // same points on every render, and on every re-render
```

## The minimal page

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<style>
  :root { --beat: .5s; --ground: #0e0e10; --ink: #f4f1ea; --accent: #d7261e; }
  html, body { margin: 0; height: 100%; background: var(--ground); overflow: hidden; }
  #stage { position: absolute; inset: 0; color: var(--ink); font-family: system-ui, sans-serif; }
  .scene { position: absolute; inset: 0; display: grid; place-content: center; opacity: 0; }
</style>
<body>
<div id="stage">
  <section class="scene" id="open"><h1>One grid</h1></section>
  <section class="scene" id="end"><h1>End card</h1></section>
</div>
<script>
const scenes = [{ id: 'open', seconds: 2.5 }, { id: 'end', seconds: 2.5 }];
const nodes = scenes.map(s => document.getElementById(s.id));
const total = scenes.reduce((sum, s) => sum + s.seconds, 0);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const clamp01 = x => Math.min(1, Math.max(0, x));

function seek(t) {
  let at = 0;
  for (const [index, scene] of scenes.entries()) {
    const local = (t - at) / scene.seconds;
    const enter = easeOut(clamp01(local / 0.35));
    nodes[index].style.opacity = String(enter);
    nodes[index].style.transform = `translateY(${(1 - enter) * 28}px)`;
    at += scene.seconds;
  }
}

window.__MOTION__ = { duration: total, fps: 30, ready: false, settled: Promise.resolve(), seek };
seek(0);
document.fonts.ready.then(() => { window.__MOTION__.ready = true; });
</script>
```

Note the opacity in that skeleton: it is scaffolding, not a move. Once the film
is real, each scene's motion must be physical (see
`references/motion-phrases.md`); opacity is only the cross-fade layer that
carries the cut.

## Fonts

Three options, in order of preference:

1. **System stack.** Zero risk, zero bytes. Fine for a film that is about
   layout rather than letterforms.
2. **Subset Google Fonts into the project.**
   `node scripts/motion.mjs fonts plan.json film/` writes `film/fonts.css` and
   `film/assets/fonts/*.woff2` for the families named in the card's type table,
   plus `SOURCES.md` with the licence. Link `fonts.css` and keep
   `font-display: block` so the first frame does not render in a fallback.
3. **A licensed file the user supplies.** Reference it relatively; do not copy
   it outside the project.

Never `@import` a font URL at render time: the renderer runs offline-first, and
a failed font fetch silently changes every measurement in the film.

## How the renderer uses this

1. Launch a headless browser, open `index.html` from `file://`.
2. Poll for `window.__MOTION__.ready` (20 s budget).
3. For frame `i` at `t = i / fps`: `seek(t)`, await `settled`, await two
   animation frames, `Page.captureScreenshot` as JPEG.
4. Pipe `frames/%05d.jpg` through `ffmpeg` at the declared rate.
5. Write `poster.jpg` (the last frame, which the end-card hold guarantees is at rest)
   and `contact.jpg` (12 tiles).

Because step 3 is the only way a frame is produced, a composition that honours
`seek` will re-render byte-identically (modulo JPEG quantization) on any machine
with the same fonts available.

# Build the composition

The film is one HTML file plus whatever it must carry (fonts, images it
generated itself). No build step, no bundler, no framework. If the file cannot
be opened from disk and scrubbed, it is not finished.

## File layout

```
film/
├── plan.json          the script and timings (validated by motion.mjs check)
├── index.html         the composition
├── assets/            only what the film needs: fonts, generated images
└── out/               render output: film.mp4, poster.jpg, contact.jpg
```

Keep `plan.json` authoritative for copy and timings. When you edit a headline,
edit it in both places and re-run `check` — a plan that disagrees with the film
is worse than no plan, because the handoff will quote it.

## The skeleton

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><!-- the plan's title --></title>
<style>
  /* 1. tokens — one block, everything downstream reads from it */
  :root {
    --G: #0e0e10;          /* ground */
    --I: #f4f1ea;          /* ink */
    --A: #d7261e;          /* accent */
    --beat: .5s;           /* 60 / BPM */
    --quick: calc(var(--beat) / 4);
    --move: calc(var(--beat) / 2);
    --settle: calc(var(--beat) * 2);
    --ease-lock: cubic-bezier(.2, .9, .2, 1);   /* arrives and stops */
    --ease-drop: cubic-bezier(.5, 0, .9, .4);   /* falls */
    --grid: 144px;         /* one of twelve columns */
    --gutter: 24px;
    --edge: 96px;          /* stage padding */
  }
  /* 2. stage — fixed 1920×1080 design box, scaled to the viewport if needed */
  html, body { margin: 0; height: 100%; background: var(--G); overflow: hidden; }
  #stage { position: absolute; inset: 0; width: 1920px; height: 1080px;
           transform-origin: 0 0; color: var(--I);
           font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  .scene { position: absolute; inset: 0; padding: var(--edge); opacity: 0; }
  @media (max-width: 1919px) { /* preview only: the renderer is always 1:1 */ }
</style>
<body>
<div id="stage">
  <section class="scene" id="open">…</section>
  <section class="scene" id="proof">…</section>
  <section class="scene" id="end">…</section>
</div>
<script>
  /* 3. data — the plan, restated as the only source of truth in the page */
  const FILM = { /* id, seconds, headline, body, move per scene */ };
  /* 4. helpers — easing, clamp, seeded rand, text measurement once at ready */
  /* 5. seek(t) — one branch per scene, absolute state, no timers */
  /* 6. contract + preview loop */
</script>
```

The stage is a **fixed 1920×1080 box**. The renderer's viewport is the plan's
`canvas`, so do not use `vw`/`vh` for type sizes: a film sized in viewport units
renders differently at every capture size and cannot be re-rendered at another
resolution.

## Two ways to lay out a scene

**A. Pose-to-pose (default).** Each scene is a static composition; `seek` moves
parts of it between poses. Compute each value from the scene's local progress:

```js
function seekScene(node, local) {
  const p = clamp01(local / 0.4);              // 0 → 1 over the first 40% of the scene
  const lift = (1 - easeOut(p)) * 240;         // px it still has to travel
  node.querySelector('.plate').style.transform = `translateY(${lift}px)`;
  node.querySelector('.rule').style.transform = `scaleX(${easeOut(p)})`;
}
```

**B. Canvas2D.** Use it when the card is `render: canvas` (point fields, liquid
glass, generative art). Keep one `<canvas>` at the plan's pixel size, clear it
every frame, and draw as a function of `t`:

```js
const ctx = canvas.getContext('2d');
function seek(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // … draw from t only
}
```

Canvas has no CSS transitions, so determinism is easier; the cost is that text
layout must be measured with `ctx.measureText` and cached at `ready`.

## The five-rule check

Every style card lists five numbered rules. Satisfy them as **layout
constraints before animating** — read the card's `## The five rules` section and
turn each into a DOM fact:

| rule shape (from the cards) | layout fact that satisfies it |
|---|---|
| "one grid, one axis" (swiss) | every block's left edge uses the same `--grid` multiple; no centred stack |
| "three primaries only" (bauhaus) | `--G`, `--I` and at most two of the card's primaries are the only colours in the file |
| "draw the axis first" (art-deco) | the vertical axis element is in the DOM and its mirrored children are generated from it |
| "one colour per block, black outline, a little tilt" (memphis) | outline width is one token; every tilt is a whole-degree value from the same set |
| "cut paper, shadow is height" (mid-century) | each sheet has a shadow whose offset encodes its height; nothing has a blur over 8 px |

If the plan declares fewer than two `rule`s, the checker warns: the film will
read as a pastiche. Wire at least two rules and say in the handoff which ones.

## Motion, wired to the beat

- Derive every duration from `--beat`: a 120 BPM film has a 0.5 s beat, a
  0.25 s half-beat, a 0.125 s quick.
- Land **entrances** on a beat or half-beat; let **exits** take a half-beat;
  hold completed states for whole beats.
- Reading time is `0.5 + 0.3 × words` seconds — the checker already enforces it
  per scene, so a scene that passes has time to be read.
- Stagger a multi-element entrance by `--quick` per element, no more; a
  5-element stagger at 0.125 s reads as one gesture, at 0.4 s as a slideshow.
- Use the phrases in `references/motion-phrases.md`; each one is a physical
  action with working CSS. Name the phrase in the plan's `move` field so the
  script and the code agree.

## Aspect ratios

`9:16` is not the 16:9 frame scaled down — text re-flows and the grid changes
shape. Handle it by making the stage's layout read `--stage-w` and column count
from the canvas:

```js
const columns = canvas.w > canvas.h ? 12 : 4;   // 16:9 vs 9:16
```

Then set the stage size and re-lay the scenes. A phone-shaped film wants bigger
type relative to the frame, fewer elements per scene, and the end card higher
(it is where thumbs are not).

## Accessibility and captions

A silent film still has a text layer: keep the headline and body as real text
(as above) rather than baked into an image, so a viewer can read them and a
later caption pass can quote them. If the user needs captions, the plan already
has the words — emit a `.vtt` beside the MP4 with the scene start times.

## Performance

- One canvas, one `<img>` per element reused across scenes — no element
  created inside `seek`.
- Cache `getBoundingClientRect()` and `measureText()` results at `ready`.
- Avoid `filter: blur()` on large live areas when the film is 60 fps: it forces
  a re-composite per frame. Prefer a pre-blurred layer, or reduce the radius.
- `backdrop-filter` is the one exception worth its cost (liquid glass) — but
  test at the target size first; it is the most common reason a render crawls.

## Re-render loop

```bash
node scripts/motion.mjs check film/plan.json          # copy and timings
node scripts/render.mjs film/index.html --stills 1.2,4.0,7.1   # fast look
# fix what the stills show
node scripts/render.mjs film/index.html --out film/out          # full film
```

Do not encode a full film to check one word. Stills are the iteration loop;
the encode is the proof.

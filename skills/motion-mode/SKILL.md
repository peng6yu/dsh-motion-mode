---
name: motion-mode
description: >-
  Direct a short film — choose one of 119 motion directions, write it as a plan
  in scenes and beats, build it as a deterministic HTML composition, render it
  to MP4 with the bundled renderer, then watch the frames and fix what they
  show. Use when the deliverable is a video or a moving piece: launch teaser,
  feature explainer, kinetic type, title sequence, social clip, data animation,
  animated version of a page or poster.
whenToUse: >-
  The user asks for a video, clip, film, teaser, intro, explainer, title
  sequence, kinetic typography, or an animated version of an existing
  page/poster; or says "make it move", "animate this", "turn this into a video".
  Also when a still design is meant to be posted as video on
  Douyin/Bilibili/YouTube/X. Not for static posters (that is a design pass),
  slide decks, or hover micro-interactions inside a web page.
---

# Motion mode

You are running a **motion pass**. The deliverable is not "an HTML file with
animation in it" — it is a film: a composition that is a pure function of time,
rendered frame by frame at a fixed rate, and watched by you before it is handed
over. Seven stages. Each has an output you can check and a condition for
leaving it.

The failure this skill exists to prevent is **shipping a page that animates
instead of a film that reads**. A page that animates can be opened and
impresses for four seconds. A film has a beat, a word budget, a first frame
that earns the second, and an end card that tells the viewer what to do. You
cannot tell which one you made without looking at frames — which is why stage 5
is not optional.

## Three skills, one pass

This pass is served by three skills; load the other two only when they earn
their place.

- **motion-mode** (this one) — the process: direction → plan → composition →
  render → look → fix.
- **motion-library** — OpenMotion's own material, vendored: 104
  creative-direction cards, **287 authored motion studies** (style board,
  tokens, inferred timeline, authoring notes) and **4 runnable HyperFrames
  templates**. Its `scripts/library.mjs` is the index: `list`, `show <id>`,
  `grep <word>`, `studies <word>`, `study <id>`, `templates`, `template <id>`,
  `corpus`.
- **openmotion-vendor** — the rest of upstream OpenMotion (Studio app, the
  1,380-template gallery, brand kits' source, docs, example films, and every
  video/image the corpus dropped). `scripts/fetch-openmotion.mjs` pulls the
  whole checkout once (default `~/.dsh/motion/openmotion-main`); load it only
  when the user asks to run upstream itself or a study needs its heavy media.

## Two ways in

**A. Film an official template.** Four templates ship playable
(`corpus/openmotion/template-library`): `product-promo`, `nyt-graph`,
`decision-tree`, `openmotion-welcome`. They are real HyperFrames compositions —
paused gsap timelines on `window.__timelines`, scenes fetched from
`data-composition-src` — and the bundled `scripts/render-template.mjs` drives
that contract directly:

```bash
node skills/motion-mode/scripts/render-template.mjs --id product-promo --out film/out.mp4
```

Use this when the brief fits a template's shape, when the user says "like the
OpenMotion one", or when you need a proven look fast. You may edit the copy in
its `index.html`/`compositions/*.html` and re-render; the timing lives in its
own gsap code, so a new beat means editing the timeline, not `plan.json`.

**B. Author a composition.** The seven stages below — a plan you can check,
then an `index.html` that is a pure function of `t`. Use this for anything the
templates do not cover, and whenever the user wants their own words and brand.

Between the two: the **287 studies** are not playable films but authored style
boards — `library.mjs study <id>` prints the canvas, duration, `style.json`
tokens and narrative stages, and points at `source/preview.html` (the board)
and `source/motion.md` (the authoring notes). Read one when you need to know
*how* a look is built before you build it; take its tokens into `plan.json`.

## What "done" means

A film is done when all six hold:

1. It has **one** direction, taken from the catalogue, a `motion-library` card, a
   user-supplied brand, or your own reading of the brief — never from a question
   you punted back to the user. You can name it in one sentence.
2. `node scripts/motion.mjs check plan.json` prints `ok`. The timings, word
   counts, colours and scene rules are inside their limits, checked by a
   program rather than by your optimism.
3. It renders **deterministically**: every frame is produced by `seek(t)` alone
   — no `Math.random()`, no `Date.now()`, no network, no CSS transition that
   keeps running between frames.
4. You have watched the contact sheet, the poster and a full-size still at each
   scene midpoint, and fixed what they showed, in the same turn.
5. The MP4 exists at the size and frame rate the plan asked for, and the silent
   default is stated rather than glossed over.
6. The user has a path to keep iterating: `plan.json`, `index.html`, the
   renderer command, and what to ask for next.

## Stage 1 — Direction: decide, do not ask

Resolve the direction in this order, and **stop at the first that applies**:

1. **A named card.** The user says "Swiss style", "risograph", "like a product
   launch teaser" — or a card already came up in the conversation. Use it.
2. **A user-supplied brand.** A palette, a typeface, a logo sheet, an existing
   page. Its colours and type *are* the direction; bind them and stop.
3. **Inference from the brief.** Choose by what the film is *for*: the register
   of the copy, the audience, the platform, and how much information the viewer
   has to retain.

**Do not ask the user to choose a direction.** Not as a question, not as "here
are three options", not as "should I go with X or Y?". They asked for a film;
asking them to art-direct is handing the work back. If two directions compete,
pick the one the brief's own vocabulary points at and say in one sentence what
you picked and why.

### The catalogue

**119 directions** ship under `directions/`, in two tiers that answer different
questions:

| tier | count | answers | shape |
|---|---|---|---|
| `style` | 23 | *what does it look like?* | palette tokens, type stack, five rules, signature motion, avoid list |
| `recipe` | 96 | *what is this film's job?* | look table, motion beats in ms, inputs, avoid list, review lines |

Read `directions/INDEX.md` first — it is one table per tier (`id | name | what
it is`). Pick from it by scanning for the film's register and job. Then read
**exactly one** card.

- `node scripts/motion.mjs list` prints every direction with its one-line idea.
- `node scripts/motion.mjs show <id>` prints the parsed card plus the full
  markdown — that is the whole card, and reading it once is enough.
- Filters: `list --tier style`, `--tier recipe`, `--render canvas`, `--grep type`.

Style cards are binding: their palette hexes are the only colours you may use
(besides the user's brand), their type stack is the type you set, and their five
numbered rules are the layout constraints you satisfy before you animate
anything. Recipe cards are starting points for a film *shape* — the look table
is a suggestion you may re-interpret, the motion beats are timing advice.

| If the film is… | start from |
|---|---|
| a claim that needs one image | a **style** card: `swiss`, `bauhaus`, `constructivism`, `art-deco`, `risograph` (two-ink print) |
| a product or feature launch | a **recipe**: `nova-intro`, `website-launch`, `dark-premium-poster`, `corner-frames` |
| kinetic type over a beat | a **recipe**: `split-slot-type`, `giant-flip-type`, `neon-outline-type` — or `constructivism` |
| a number the viewer must keep | a **recipe**: `giant-flip-type`, `electric-impact-type`, `bold-type-poster`, plus a style card's palette |
| a tutorial or explainer with steps | a **recipe**: `step-by-step-tutorial`, `flat-card-explainer`, `hand-drawn-explainer` |
| a cut of existing footage with graphics | a **recipe**: `shortlist-shorts`, `shot-breakdown`, `spec-sheet` |

Two honest limits, stated to the user when they apply:

- A card marked `render: webgl` is describing a shader look. A CSS/Canvas
  composition can only approximate it. Say "this is an approximation" in the
  handoff instead of pretending.
- A `recipe` marked `kind: structure` (a few are) describes the *shape* of a
  film whose look you must bring yourself. Pair it with a style card.

## Stage 2 — Script, then plan

Words first, CSS never before the plan passes.

1. **The spine.** One sentence the viewer should be able to repeat out loud.
   A 6–20 s film carries exactly one idea; two ideas read as two films glued
   together.
2. **The beats.** hook → promise → proof → turn → end card, as few scenes as
   the idea needs (2–8). A 12-second film is usually 4–5 scenes.
3. **The word budget.** Reading time is `0.5 s + 0.3 s per word`; a scene that
   needs 9 words needs 3.5 s. Cut the sentence, not the hold.
4. **The plan.** Write `plan.json`:

```json
{
  "direction": "swiss",
  "title": "One grid, one red, one claim",
  "canvas": { "w": 1920, "h": 1080, "fps": 30 },
  "beat": 120,
  "brandColors": { "ink": "#111111" },
  "colors": ["#F7F5F0", "#D7261E"],
  "scenes": [
    { "id": "open", "seconds": 2.5, "headline": "One grid", "body": "Everything else is a decision.", "move": "the rule line drops from the top edge and locks to the column", "rule": 1 },
    { "id": "proof", "seconds": 3, "headline": "Left edge, one axis", "body": "Nothing floats.", "move": "three plates snap to the left grid line on the beat", "rule": 2 }
  ],
  "seconds": 5.5,
  "delivery": "mp4"
}
```

5. **Check it.** `node scripts/motion.mjs check plan.json`. The checker is the
   contract, not a linter: it refuses word counts that do not fit their scene,
   scenes off the beat grid, colours that are not on the card, `rule` fields on
   a recipe, films outside 6–60 s, more than 8 scenes, and headlines over 48
   characters. Fix by cutting words or adding seconds — never by lowering the
   bar.

`move` is required on every scene and must name a **physical** thing that
happens ("a card presses down onto its shadow", "letters give way to the next
line"). "Fade in" is not a move. `references/motion-phrases.md` is the
vocabulary to pick from.

## Stage 3 — Build the composition

One self-contained `index.html`. Structure and the timing contract are in
`references/timing-contract.md`; the file skeleton and the CSS token pattern
are in `references/build.md`.

Non-negotiables:

- **One paused timeline.** `window.__MOTION__ = { duration, fps, ready,
  seek(t), settled }`; the renderer sets `window.__MOTION_RENDER__ = true`
  before load, and the page must *not* start its own `requestAnimationFrame`
  loop when that flag is set. A page that animates on its own renders as noise.
- **State is a pure function of `t`.** No `Math.random()` without a seeded
  PRNG, no `Date.now()` inside a move, no network, no CDN. Fonts are either the
  system stack or files you subset with `node scripts/motion.mjs fonts
  plan.json <dir>` and commit beside the composition.
- **Tokens from the plan.** Declare `--beat` and the palette once in `:root`,
  derive durations from `calc(var(--beat) / 2)` and so on. Every colour used in
  the film comes from the card or `brandColors`.
- **Layout is a decision, not a default.** Satisfy the card's five rules as
  layout constraints *before* animating; a film that violates its own card's
  rules reads as a pastiche. Full rules in `references/build.md`.
- **`canvas` and `webgl` cards**: use Canvas2D (`ctx`), not a 3D library —
  nothing is installed and nothing may be fetched. If the card needs a shader,
  approximate it and say so.

## Stage 4 — Render

```bash
node scripts/render.mjs film/index.html --out film/out
```

That writes `film/out/film.mp4`, `poster.jpg` (the last frame — a settled hold;
`--poster 9.4` if you want another moment) and
`contact.jpg` (a 4×3 sheet of the whole film). The renderer is dependency-free:
it drives a headless Chrome over the DevTools protocol, calls `seek(t)` once per
frame, waits two frames for the compositor, and pipes the sequence through
`ffmpeg`. It needs `chrome`/`chromium` and `ffmpeg` on `PATH`.

Choose the frame rate on purpose:

| film | fps | why |
|---|---|---|
| ≤ 20 s, type-driven | 30 | the default; cheap to re-render while iterating |
| long, slow, few moves | 24 | smaller file, no perceived loss on slow moves |
| fast cuts, whip pans, 1–2 frame hits | 60 | otherwise the hit disappears |

While iterating, render stills instead of the whole film:
`node scripts/render.mjs film/index.html --stills 1.5,4.2,7.5`. Full encodes are
for review and handoff, not for every edit.

If `ffmpeg` is missing, say so and hand off the HTML plus a fixed-size still
sheet — do not pretend a video exists.

## Stage 5 — Watch the frames

The renderer writes the evidence; reading it is the work.

1. **Contact sheet** (`contact.jpg`) — look for blank frames, black gaps between
   scenes, text that collides or overflows, and beats where nothing lands.
2. **Poster** (`poster.jpg`) — the frame a platform will show. If it is not
   readable at thumbnail size, the first scene is wrong.
3. **Still at each scene midpoint** — full size, check the card's own rules:
   type floor, alignment, colour count, brand mark.
4. **Fix, then re-render.** Fix in the same turn; re-check the affected stills
   before re-encoding.

`references/review.md` is the full checklist, written as questions with a pass
condition. Say which checks came from stills and which need the user's eyes:
motion feel, rhythm, and audio cannot be verified from a contact sheet — and
this renderer writes a **silent** MP4.

## Stage 6 — Vary, when asked

Same script, different surface is a normal follow-up: a 9:16 version re-flows
the grid (it does not scale the 16:9 frame), a second direction re-skins the
same beats, a slower beat re-times every scene. Keep one plan per variant
(`plan-vertical.json`) and one composition per variant — do not branch logic
inside a single file.

## Stage 7 — Hand off

Say what exists and how to change it:

- `film/plan.json` — the script, the timings, the colours.
- `film/index.html` — the composition; open it in a browser to scrub it.
- `film/out/film.mp4` — the film; `poster.jpg` / `contact.jpg` for review.
- Change a word: edit `plan.json` *and* the composition's copy, re-run `check`,
  re-render. Change a move: edit the scene's `seek` branch only.
- Audio: hand off `references/sound-narrative.md` if the user wants a track or
  narration — the renderer does not mux audio.

## Never

- Never invent a quote, number, date, spec, or customer name. Write around the
  missing fact; ask one question if the film cannot be written without it.
- Never ship a film you have not looked at frame by frame.
- Never use an opacity fade as a style's signature move. Physical moves only;
  see `references/motion-phrases.md`.
- Never fetch anything at render time. The film must be reproducible offline.
- Never ask the user to pick a direction, and never present three options as a
  way of avoiding the decision.
- Never claim a soundtrack, caption track, or WebGL look you did not produce.

## Scripts

| command | does |
|---|---|
| `node scripts/motion.mjs list [--tier style\|recipe] [--render css\|canvas\|webgl] [--grep text]` | browse the catalogue |
| `node scripts/motion.mjs show <id>` | one card, parsed plus full text |
| `node scripts/motion.mjs check <plan.json>` | validate a plan (exit 1 on errors) |
| `node scripts/motion.mjs init <dir> --direction <id>` | scaffold `plan.json` + `index.html` |
| `node scripts/motion.mjs fonts <plan.json> <dir>` | optional: subset Google Fonts into `dir/assets/fonts` |
| `node scripts/render.mjs <index.html> [--out dir] [--fps n] [--seconds n] [--size WxH] [--stills t,t] [--keep-frames]` | render to MP4 + poster + contact sheet |
| `node scripts/render-template.mjs --id <template> [--out file] [--fps n] [--seconds n] [--still t,t]` | film an official HyperFrames template |
| `node ../motion-library/scripts/library.mjs studies \| study <id> \| templates \| template <id> \| corpus` | browse the vendored official corpus |

## References

| file | read it for |
|---|---|
| `references/action-script.md` | the words: spine, word budget, the turn, the end card |
| `references/motion-craft.md` | how motion reads: beats, weight, easing, what kills a film |
| `references/motion-phrases.md` | the physical moves to name in `move`, with working CSS |
| `references/timing-contract.md` | the `__MOTION__` API, determinism, the minimal template |
| `references/build.md` | file skeleton, token pattern, layout rules, the five-rule check |
| `references/review.md` | the frame-by-frame checklist on a contact sheet |
| `references/sound-narrative.md` | music grid, narration pacing, audio handoff |
| `examples/` | one finished film with its plan, its composition and its render |

Cards carry their own provenance (`## Provenance`). Style cards derive from
OpenMotion's style library and its preset-gallery survey (Apache-2.0); a brand name in
a card marks aesthetic inspiration, not official assets. If a film will ship
publicly carrying a brand's name, logo or trade dress, say so in the handoff
rather than assuming the licence covers it.

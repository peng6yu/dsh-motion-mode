# Motion mode

A DeepSeek Harness agent preset. It is **Standard mode plus a film pass**: the
tool catalogue is the shipped `standard` one, the persona is a motion agent, and
one extra skill (`motion-mode`) becomes discoverable.

## What it adds

| | |
|---|---|
| **119 directions** | 23 `style` cards (a look: palette, type stack, five layout rules, signature motion) and 96 `recipe` cards (a film's job: look table, motion beats in ms, inputs, avoid list, review lines) |
| **A plan contract** | `plan.json` — direction, canvas, beat, colours, scenes with `seconds / headline / body / move`, validated by a program, not by vibes |
| **A checker** | `skills/motion-mode/scripts/motion.mjs check` refuses copy that cannot be read in its scene, scenes off the beat grid, colours that are not on the card, and films outside 6–60 s |
| **A renderer** | `skills/motion-mode/scripts/render.mjs` drives a headless Chrome over the DevTools protocol, calls `seek(t)` once per frame, and pipes the sequence through `ffmpeg` — no dependencies, no bundler, no daemon |
| **Review evidence** | every render writes `film.mp4`, `poster.jpg` (the last frame) and `contact.jpg` (a 4×3 sheet of the whole film), so the agent can look at what it made |
| **104 library cards** | OpenMotion's own creative-direction cards, shipped verbatim under `skills/motion-library/` and searched with `scripts/library.mjs` — a worked-out Look / Motion / Type table whenever the catalogue is too abstract |
| **The rest of OpenMotion, on demand** | `skills/openmotion-vendor/scripts/fetch-openmotion.mjs` pulls the full 267 MB checkout (Studio, 1,380 templates, design systems, components, brand kits, docs, examples) into `~/.dsh/motion/openmotion-main` |

## The seven stages

1. **Direction** — choose from the catalogue, a supplied brand, or the brief's
   register. The agent never asks you to pick.
2. **Script** — one spine sentence, hook → promise → proof → turn → end card, a
   word budget measured in seconds.
3. **Plan** — `plan.json`, then `motion.mjs check` until it prints `ok`.
4. **Build** — one self-contained `index.html` exposing
   `window.__MOTION__ = { duration, fps, ready, seek(t), settled }`. State is a
   pure function of `t`: no `Math.random()`, no wall clock, no network.
5. **Render** — `render.mjs` produces the MP4 and the evidence.
6. **Watch** — contact sheet, poster, one full-size still per scene; fix in the
   same turn; re-render.
7. **Hand off** — plan, composition, MP4, poster, and how to change a word, a
   move or an aspect ratio.

## Requirements

- **Node ≥ 22.19** (the scripts are dependency-free; `fonts` uses built-in
  `fetch`).
- **Chrome or Chromium on `PATH`** (or `--chrome` / `CHROME_PATH`) for the
  renderer.
- **ffmpeg on `PATH`** for the encode. Without it the checker warns and the
  agent hands off the HTML plus stills instead of a video.

The film itself needs none of this: `index.html` opens in a browser and scrubs
with a pointer.

## What it does not do

- **No audio.** The renderer writes a silent MP4;
  `references/sound-narrative.md` describes the handoff if you want a track or
  narration.
- **No 3D library and no shaders.** Cards marked `render: webgl` are
  approximations in CSS/Canvas2D, and the agent says so.
- **No daemon, no MCP tools, no editor pane.** This is an agent preset, not an
  application host. If you want OpenMotion's own workspace, Studio pane and MCP
  tools inside DSH, that is upstream's separate `integrations/dsh` plugin.
- **No published-video pipeline.** It renders files; uploading is yours.

## Files

```
cordis.patch.yml                  one @deepseek-ai/dsh-agent-preset declaration
skills/motion-mode/SKILL.md       the workflow
skills/motion-mode/references/    script, craft, phrases, timing contract, build, review, sound
skills/motion-mode/directions/    23 style cards, 96 recipe cards, catalog.json, INDEX.md
skills/motion-mode/scripts/       motion.mjs (catalogue + plan checker), render.mjs (CDP → ffmpeg)
skills/motion-mode/examples/      one finished film: plan, composition, render
skills/motion-library/cards/      104 OpenMotion cards, one directory each (card.md +
                                  references/scripts), plus catalog.json
skills/motion-library/scripts/    library.mjs — list / grep / show a card
skills/openmotion-vendor/         the parts that don't ship, and how to fetch them
licenses/Apache-2.0.txt           upstream licence for the library cards
```

## Provenance

Direction cards are derived from **OpenMotion** (Apache-2.0,
<https://github.com/nexu-io/openmotion>): its style library, its recipe library
and its director notes. The two scripts, the plan schema, the timing contract
and the review checklist are rewritten for this preset. Details in
[ATTRIBUTION.md](../ATTRIBUTION.md).

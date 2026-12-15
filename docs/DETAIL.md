# Motion mode

A DeepSeek Harness agent preset. It is **PTC mode plus a film pass**: the
tool catalogue is the shipped `standard` one, the persona is a motion agent, and
one extra skill (`motion-mode`) becomes discoverable.

## What it adds

| | |
|---|---|
| **119 directions** | 23 `style` cards (a look: palette, type stack, five layout rules, signature motion) and 96 `recipe` cards (a film's job: look table, motion beats in ms, inputs, avoid list, review lines) |
| **A plan contract** | `plan.json` — direction, canvas, beat, colours, scenes with `seconds / headline / body / move`, validated by a program, not by vibes |
| **A checker** | `skills/motion-mode/scripts/motion.mjs check` refuses copy that cannot be read in its scene, scenes off the beat grid, colours that are not on the card, and films outside 6–60 s |
| **Two renderers** | `skills/motion-mode/scripts/render.mjs` films your own composition; `render-template.mjs` mounts one of OpenMotion's four authored HyperFrames templates (lazy `data-composition-src` scenes, gsap timelines in `window.__timelines`, `paused: true`), seeks them frame by frame and pipes the sequence through `ffmpeg` — no dependencies, no bundler, no daemon |
| **Review evidence** | every render writes `film.mp4`, `poster.jpg` (the last frame) and `contact.jpg` (a 4×3 sheet of the whole film), so the agent can look at what it made |
| **The authors' corpus, offline** | `corpus/openmotion/` ships the whole upstream tree — 15,647 files / 232 MB, only `.git` and `node_modules` dropped: 104 creative-direction cards, **287 authored motion studies** (style.json tokens, inferred timeline, motion.md notes, preview boards), **4 runnable HyperFrames templates**, 1,446 design files, 372 design-skill docs, components, brand kits and examples — browsed with `skills/motion-library/scripts/library.mjs` (`list`, `study`, `templates`, `corpus`) |
| **Upstream re-sync** | nothing is held back any more; `skills/openmotion-vendor/scripts/fetch-openmotion.mjs` pulls a fresh checkout (`~/.dsh/motion/openmotion-main`) and `tools/vendor-corpus.mjs` rebuilds `corpus/` from it when OpenMotion ships new material |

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
skills/motion-mode/scripts/       motion.mjs (catalogue + plan checker), render.mjs (CDP → ffmpeg),
                                  render-template.mjs (official templates → MP4)
skills/motion-mode/examples/      one finished film: plan, composition, render
skills/motion-library/cards/      104 OpenMotion cards, one directory each (card.md +
                                  references/scripts), plus catalog.json
skills/motion-library/scripts/    library.mjs — cards, studies, runnable templates, corpus inventory
skills/openmotion-vendor/         the parts that don't ship, and how to fetch them
corpus/openmotion/                the whole upstream tree, 15,647 files: cards, studies,
                                  templates, design, skills, components, brand kits,
                                  examples, Studio, gallery, web, docs, media — plus
                                  catalog.json, templates.json, MANIFEST.json
tools/                            vendor-corpus.mjs, import-library.mjs, push-via-api.mjs,
                                  check-skills.mjs
licenses/Apache-2.0.txt           upstream licence for the library cards
licenses/openmotion/               per-directory NOTICE / licence files that ship with the
                                  vendored trees
```

## Provenance

Direction cards are derived from **OpenMotion** (Apache-2.0,
<https://github.com/nexu-io/openmotion>): its style library, its recipe library
and its director notes. `corpus/openmotion/` mirrors 15,647 of its files
verbatim (the studies, runnable templates, design systems, components, brand
kits, skill docs, examples, the Studio source, the gallery and every media file),
minus only `.git` and `node_modules`. Individual notices travel with the
subtrees in `licenses/openmotion/`; third-party art in the brand kits and
examples stays the property of its owners. The scripts, the plan schema, the
timing contract and the review checklist are rewritten for this preset.
Details in [ATTRIBUTION.md](../ATTRIBUTION.md).

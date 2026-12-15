# Attribution and provenance

This package is derived from **OpenMotion** — <https://github.com/nexu-io/openmotion>
— which is licensed **Apache-2.0** (repository `LICENSE`; individual files carry
no per-file header). Nothing here is a fork of OpenMotion's studio, daemon, MCP
server or Electron shell. Its *content* was taken and reworked into a DeepSeek
Harness agent preset.

## What was taken

| From OpenMotion | Here | Licence | Changes |
| --- | --- | --- | --- |
| `library/skills/openmotion-design-styles/references/styles.json` (23 style cards) | `skills/motion-mode/directions/styles/<id>.md` + `catalog.json` | Apache-2.0 | Each card re-rendered from JSON to Markdown in a fixed section order (Idea / Render tier / Palette / Type / The five rules / Signature motion / Fits / Avoid / Provenance). Values — palette hexes, type stacks, rules, motion notes — are unmodified. `catalog.json` carries the same data in machine form for the checker. |
| `library/skills/openmotion-*/SKILL.md` (96 recipe cards) | `skills/motion-mode/directions/recipes/<id>.md` + `catalog.json` | Apache-2.0 | The OpenMotion-host boilerplate was removed: the "install the production Skill / open a project / MCP tool discovery" paragraph, the `**Status:** recipe` line, and the `openmotion_*` tool instructions. The creative content (look table, motion beats, inputs, avoid, review, provenance) is kept verbatim. |
| `skills/openmotion-director/references/sound-narrative.md`, `examples.md`, and producer references (`plan.md`, `build.md`, `review.md`) | `skills/motion-mode/references/` | Apache-2.0 | Rewritten for a preset with no OpenMotion host: the plan schema, timing contract, file layout, render loop and review checklist are new work describing this package's own scripts. Rules that survived (beats, easing, reading time, type floor, "opacity is never a style move", contact-sheet review) are credited at the end of each file. |
| `library/skills/openmotion-*/` (104 creative-direction cards: `SKILL.md` + references, scripts, small assets) | `skills/motion-library/cards/<id>/` + `catalog.json` | Apache-2.0 | Copied verbatim, with `SKILL.md` renamed `card.md` and a one-line provenance header added. Media over 1 MB and video comparisons are not shipped (fetch the full checkout instead). The text of each card — Look / Motion / Type tables, rules, references — is unmodified. |
| `library/templates/catalog/` (287 motion studies), `template-library/` (4 runnable HyperFrames films), `library/design/`, `library/design-systems/`, `library/components/`, `library/brand-kits/`, `examples/` | `corpus/openmotion/` (9,117 files, 94.3 MB) | Apache-2.0, with the per-directory NOTICE files honoured | Copied verbatim by `tools/vendor-corpus.mjs`; no file edited. Videos, large stills and fonts over the size bar are not shipped — the manifest records exactly what was skipped (`corpus/openmotion/MANIFEST.json`). The upstream NOTICE and licence files ship beside their content and again under `licenses/openmotion/`. |
| `studio/`, `templates/` (the 1,380-project gallery), `docs/`, `src/`, `web/`, `packages/`, `tests/` | not shipped; fetched on demand by `skills/openmotion-vendor/scripts/fetch-openmotion.mjs` | Apache-2.0 | Untouched checkout. The script records its source URL; nothing here is relicensed. |
| `references/styles.json` → `scripts/style.mjs` | `skills/motion-mode/scripts/motion.mjs` | Apache-2.0 | The catalogue/validate/fonts commands were re-implemented without dependencies and without OpenMotion's `--need docx/pptx/xlsx` same-run export. `render.mjs` has no upstream counterpart; it is original (headless Chrome over CDP → ffmpeg). |

## What was not taken

The OpenMotion application itself ships only through
`scripts/fetch-openmotion.mjs`: no daemon, no MCP tools, no asset generation,
no cloud route. The upstream `integrations/dsh` plugin is a *workspace host* for
that application; this package is an agent preset and shares none of its code.

## Trademarks

Several card names describe a design movement or a product culture (Bauhaus,
Swiss Style, Memphis, Art Deco, Liquid Glass, Mid-Century Modern, and brand-flavoured
recipes). They name *aesthetic inspiration*, not official assets. A card name
grants no trademark licence: do not use one to reproduce a company's logo,
wordmark or trade dress, and say so when a film will ship publicly carrying a
brand's name.

## The rest

`cordis.patch.yml`, the `motion-mode` and `openmotion-vendor` skill text,
`skills/motion-mode/scripts/render-template.mjs`, `tools/`, `locale/`,
`icon.svg` and `docs/` are original work, MIT licensed — see
[LICENSE](LICENSE). The 104 library cards under `skills/motion-library/` and
everything under `corpus/openmotion/` (the whole upstream tree: 15,647 files,
232 MB) are OpenMotion's Apache-2.0 material; the
upstream licence ships verbatim at
[licenses/Apache-2.0.txt](licenses/Apache-2.0.txt), and the per-directory
notices at [licenses/openmotion/](licenses/openmotion/). `references/` is mixed:
the files are written for this package, but the rules they carry were adapted
from OpenMotion's own notes, so the four adapted files are Apache-2.0 (each ends
with that line). Where a file is both, the more restrictive licence applies to
the adapted part.

The studies and templates reference third-party work — quoted video frames,
brand screenshots, fonts, gsap — whose rights stay with their owners; the
upstream NOTICE files say so and are shipped unchanged. Nothing here is
relicensed by the Apache-2.0 text.

`cordis.patch.yml` is generated from the installed `standard` preset so that
every row stays verbatim; the generator is a one-off script and is not shipped.

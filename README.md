# dsh-motion-mode

A **motion-direction agent preset** for DeepSeek Harness. It is Standard mode
plus a film pass: pick one of 119 motion directions, plan the film in scenes and
beats, build it as a deterministic HTML composition, render it to MP4 with the
bundled renderer, then read the frames and fix what they show.

Animated HTML is everywhere; films that read are rare. This preset exists to
close that gap: the plan is checked by a program before any CSS is written, the
composition is a pure function of time, and the agent is required to look at its
own frames before handing anything over.

## Install

The package declares one `@deepseek-ai/dsh-agent-preset` in `cordis.patch.yml`,
so installing it adds **Motion** to the composer's preset picker; nothing
changes for other modes.

```sh
# from a local checkout, into the profile you use
dsh plugin --profile web add "@local/dsh-motion-mode@link:$PWD"

# or, once published
dsh plugin --profile web add dsh-motion-mode
```

Installing adds the dependency and appends `@local/dsh-motion-mode` to
`dsh.profile.bundles` in `<profile>/package.json`; that list is what the server
reads, so a plain `pnpm add` without the CLI is not enough. The skill locates its
own directory by package name and tries both `dsh-motion-mode` and
`@local/dsh-motion-mode`, so either install shape works.

Restart the DSH server after it is listed, then pick **Motion** from the preset
selector in the composer.

Requirements: Node ≥ 22.19, `chrome`/`chromium` on `PATH` for the renderer,
`ffmpeg` on `PATH` for the encode. The composition itself needs only a browser.

## Use

Ask for a film and the agent runs the pass: it picks a direction, writes
`plan.json`, checks it, builds `index.html`, renders, and reports what the
frames showed.

> "A 10-second launch film for a note-taking app called Ledger. Dark, calm, one
> number: 4 ms sync. Vertical for Douyin."

```bash
# the catalogue
node skills/motion-mode/scripts/motion.mjs list --tier style
node skills/motion-mode/scripts/motion.mjs show swiss

# a plan, then its check
node skills/motion-mode/scripts/motion.mjs init film --direction swiss
node skills/motion-mode/scripts/motion.mjs check film/plan.json

# stills while iterating, then the film
node skills/motion-mode/scripts/render.mjs film/index.html --stills 1.5,4.2,7.5
node skills/motion-mode/scripts/render.mjs film/index.html --out film/out
```

A finished example (plan, composition, render) lives in
`skills/motion-mode/examples/`.

## The catalogue

| tier | count | answers | shape |
|---|---|---|---|
| `style` | 23 | what does it look like? | palette, type stack, five layout rules, signature motion, avoid list |
| `recipe` | 96 | what is this film's job? | look table, motion beats in ms, inputs, avoid list, review lines |

`skills/motion-mode/directions/INDEX.md` is the one-page index of both tiers.
Style cards are binding (their palette is the only palette); recipe cards are
starting points for a film's shape.

On top of that catalogue sits **`motion-library`**: OpenMotion's own 104
creative-direction cards (bubble field, paper stop motion, liquid glass logo,
editorial poster, multicam edit, …), shipped verbatim as data and searched with
`node scripts/library.mjs list | grep | show` from that skill's directory. A
card is where the catalogue is too abstract — it carries a worked-out
Look / Motion / Type table to translate into tokens and beats.

**`openmotion-vendor`** covers the rest of upstream, which is 267 MB and does not
belong in a package: the Studio app, 1,380 project templates, design systems,
component library, brand kits, docs and example films. Its
`scripts/fetch-openmotion.mjs` pulls the checkout in one command
(default `~/.dsh/motion/openmotion-main`).

## What is enforced, not suggested

- **Reading time.** `0.5 s + 0.3 s per word` must fit each scene; the checker
  refuses a plan whose copy cannot be read.
- **Beat grid.** Scenes should land on a beat or half-beat at the declared BPM.
- **Colour.** Style cards accept only their own palette plus the user's brand.
- **Determinism.** The composition must paint from `seek(t)` alone, so a render
  reproduces frame for frame.
- **Evidence.** A render is not done until the agent has read the contact sheet,
  the poster and a still per scene.

## Limits

- No audio: the MP4 is silent. `references/sound-narrative.md` covers the audio
  handoff.
- No 3D/shaders: `render: webgl` cards are approximated in CSS/Canvas2D and the
  agent says so.
- No upload or scheduling: it produces files.

## Layout

```
cordis.patch.yml                     the preset declaration (generated from standard)
skills/motion-mode/SKILL.md          the seven stages
skills/motion-mode/references/       action-script, motion-craft, motion-phrases,
                                     timing-contract, build, review, sound-narrative
skills/motion-mode/directions/       23 style cards, 96 recipe cards, catalog.json, INDEX.md
skills/motion-mode/scripts/          motion.mjs, render.mjs
skills/motion-mode/examples/         a finished film
skills/motion-library/cards/         104 OpenMotion creative-direction cards (verbatim)
skills/motion-library/scripts/       library.mjs — list / grep / show
skills/openmotion-vendor/scripts/    fetch-openmotion.mjs — pull the full upstream tree
licenses/Apache-2.0.txt              the upstream licence, verbatim
```

## Provenance and licence

Direction cards and the reference prose adapted from OpenMotion's own notes
derive from **OpenMotion** (Apache-2.0). Everything written for this preset —
the patch, the skill's own text, the two scripts, the icon, the locale files and
the example film — is MIT. See [ATTRIBUTION.md](ATTRIBUTION.md) and
[LICENSE](LICENSE).

Direction names describe *aesthetic inspiration*; a brand name in a card grants
no trademark licence. If a film will ship publicly carrying a brand's name,
logo or trade dress, say so in the handoff instead of assuming otherwise.

---
name: openmotion-vendor
description: Re-syncing with upstream OpenMotion. The package now carries the entire checkout (corpus/openmotion, 232 MB), so this skill is only for pulling a fresh upstream tree and rebuilding the corpus when OpenMotion ships new material. Load when the corpus needs updating, or when the user wants to run upstream OpenMotion's own Studio.
---

# OpenMotion, re-synced

Motion Mode is a re-expression of OpenMotion for DSH, and `corpus/openmotion/`
now carries the **entire upstream tree** — 15,647 files, 232 MB: the 287 motion
studies, the 4 runnable templates, the 104 cards, design systems, components,
brand kits, examples, the **Next.js Studio**, the 1,380-project template
gallery, web, docs and every video / still / font. Only `.git` and
`node_modules` are left out.

Nothing is "missing" any more, so this skill does one thing: refresh the copy.
Pull a fresh checkout, then rebuild the corpus from it.

Fetch that with:

Get it in one command:

```sh
node scripts/fetch-openmotion.mjs              # → ~/.dsh/motion/openmotion-main
node scripts/fetch-openmotion.mjs --ref v1.2.0 # a tag or branch
```

The script uses `curl --noproxy '*'` on purpose: on a machine whose
`HTTP(S)_PROXY` breaks TLS to GitHub, going direct is the only thing that works.

## What arrives, and what each part is for

| path | what it is | use it when |
| --- | --- | --- |
| `studio/` | the Next.js app (projects, canvas, export) | the user wants to *run* OpenMotion Studio — `cd studio && pnpm install && pnpm dev` |
| `library/skills/` | the 104 creative-direction cards — the same ones shipped here as `motion-library` | you need a card's assets (comparison mp4s, vendored three.js) rather than its text |
| `library/design/` | design systems, sections, style data | you want a worked-out palette/type system to port into `:root` |
| `library/components/` | component registry + showcase | you need to know how a Studio block is composed |
| `library/brand-kits/` | brand kit presets | a supplied brandkit should be treated like one |
| `library/templates/` | 72 MB of template projects (the Studio's own) | you want a project as raw material, not a rendered film |
| `templates/` | 1,269 project files + 111 template-library entries | you're porting a specific template |
| `examples/` | finished example films | a reference of what a finished piece looks like |
| `docs/` | upstream documentation (including `docs/skills.md`) | you need the authoring contract the cards assume |

## Ground rules

- **Reading is fine; copying is not the job.** Take a design system's numbers,
  a template's rhythm, a component's structure. Then write the Motion Mode
  version: `plan.json` → HTML composition → `render.mjs`.
- **The Studio is not required.** Everything in Motion Mode renders without it.
  Reach for it only when the user asks to run/see upstream itself, or when a
  card's assets are missing from the package.
- **Licence**: upstream is Apache-2.0 (`attribution` in this package records
  it). Files you pull here stay under that licence; do not relicense them.

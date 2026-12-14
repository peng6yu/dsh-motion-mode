---
id: generative-art
tier: style
kind: style
name: "Generative Art"
zh: "生成艺术"
era: "1960s–today"
render: canvas
idea: "Grow everything from one point with a seeded rule; change the seed, keep the family."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Generative Art · 生成艺术

**Idea.** Grow everything from one point with a seeded rule; change the seed, keep the family.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F3EEE2` | ground |
| ink | `#161616` | lines |
| orange | `#FF6A1A` | weighted colour |
| pink | `#FF2D8A` | weighted colour |
| blue | `#2346E0` | weighted colour |
| gold | `#FFC530` | weighted colour |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Archivo 800 |
| text | JetBrains Mono |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. A seed varies the image inside one visual family.
2. The same generator, version and parameters must reproduce the same frame.
3. Pick colours by weight, not uniformly.
4. Advance in small steps with an occupancy grid so ribbons never collide.
5. Place large forms first, then fill gaps with smaller ones.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Ribbons grow from a single point outward on the beat.
- The seed changes and the whole field regrows into a sibling pattern.
- Each frame is a pure function of time so renders are repeatable.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- AI and data brands
- abstract openers
- music visuals

## Avoid

- Math.random without a seed
- overlapping strokes
- uniform colour weights

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

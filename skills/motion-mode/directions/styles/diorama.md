---
id: diorama
tier: style
kind: style
name: "Diorama"
zh: "微缩景观"
era: "1950s–today"
render: webgl
idea: "Cut the world into a base, build it piece by piece, then tilt-shift it small."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Diorama · 微缩景观

**Idea.** Cut the world into a base, build it piece by piece, then tilt-shift it small.

**Render tier — `webgl`.** A WebGL look. Approximate it with Canvas/CSS and say so; do not claim the real material.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F6EEDD` | ground |
| soil | `#C99A72` | cut base layers, dark to light |
| mint | `#7FCBA8` | grass, shopfronts |
| pink | `#F28AA6` | awnings, buttons |
| lilac | `#CDB9F0` | walls |
| sky | `#7DB8E8` | water |
| window | `#FFC77A` | warm window light |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Fredoka 600 |
| text | Inter 500 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Everything is a block that slams down: fall, squash about 16%, rebound from its base.
2. Show a square-cut base with layered soil; rooms lose two walls.
3. Long lens from about 30 degrees above, a sharp band over the subject, blur above and below.
4. In UI, the model is the control: tapping a piece toggles it.
5. Dusk light and windows lighting one by one make it feel lived in.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Tiles land one after another 20–30 ms apart.
- The camera glides on a smooth spline and never stops abruptly.
- Windows light up in sequence as the finale.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- maps and places
- product ecosystems
- cosy brand worlds

## Avoid

- muddy textures
- too much blur
- cold blue night with white lights

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

---
id: low-poly
tier: style
kind: style
name: "Low Poly"
zh: "低多边形"
era: "1993–today"
render: canvas
idea: "One face, one colour: turn the light and whole faces jump between three shades."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Low Poly · 低多边形

**Idea.** One face, one colour: turn the light and whole faces jump between three shades.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FBF4E6` | ground |
| red | `#EE6B57` | accent |
| yellow | `#F4C54F` | fields, buttons |
| green | `#4DAF72` | hills |
| sky | `#8CC8EE` | water, sky |
| lilac | `#C9A6EC` | far hills |
| shade | `#7A5C86` | darkest face tint |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Outfit 700 |
| text | Outfit 500 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Each triangle is one flat colour; neighbours differ by one shade.
2. Shade by face normal so faces jump when the light moves.
3. Use as few faces as still read: fewer faces, more character.
4. One card holds one object; icons and illustrations share the same faces.
5. Three shades per colour; dark faces lean warm purple.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Triangles flip up from a flat sheet to assemble the object.
- A slow light sweep makes faces jump shade in waves.
- Objects reduce face count as they shrink into icons.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- games and edtech
- travel
- friendly product illustrations

## Avoid

- smooth shading
- gradients
- five or more shades

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

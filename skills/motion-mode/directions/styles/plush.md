---
id: plush
tier: style
kind: style
name: "Plush"
zh: "毛绒"
era: "today"
render: webgl
idea: "Soft silhouettes, dark roots and light tips, and fur that follows the body a moment late."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Plush · 毛绒

**Idea.** Soft silhouettes, dark roots and light tips, and fur that follows the body a moment late.

**Render tier — `webgl`.** A WebGL look. Approximate it with Canvas/CSS and say so; do not claim the real material.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| cream | `#FFF1E0` | ground |
| root | `#7D0A3C` | fur root |
| tip | `#FF4F97` | fur tip |
| violet | `#7B52FF` | accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Fredoka 700 |
| text | Nunito 600 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Roots dark, tips light; vary length, direction and clumping.
2. Separate the silhouette from the ground with rim light.
3. Strands lag behind the body, overshoot and settle after it stops.
4. A press compresses and recovers like a cushion.
5. Keep shapes round and huggable; no sharp corners.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- A fur ball morphs into lettering, then objects.
- Toggles slide and the fur catches up a beat later.
- Like buttons squash and bounce back.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- kids and pets
- cosy consumer apps
- playful brand moments

## Avoid

- hard edges
- stiff fur that moves with the body
- cold colours

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

---
id: liquid-chrome
tier: style
kind: style
name: "Liquid Chrome"
zh: "液态金属"
era: "1990s–today"
render: webgl
idea: "A mirror surface that melts between letters and forms; the reflection is the colour."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Liquid Chrome · 液态金属

**Idea.** A mirror surface that melts between letters and forms; the reflection is the colour.

**Render tier — `webgl`.** A WebGL look. Approximate it with Canvas/CSS and say so; do not claim the real material.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| night | `#090E18` | ground |
| ink | `#F5F5F2` | text |
| pink | `#ED80B8` | environment tint in the reflection |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Archivo 900 |
| text | Inter 500 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Chrome has no colour of its own; it shows a sky above and dark ground below, split by one bright horizon.
2. Shapes join and separate with smooth blends, like mercury.
3. Keep one tinted environment colour; the rest is neutral.
4. Edges stay crisp; highlights are sharp, not glowing.
5. Text on chrome needs a dark plate or very large size.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Letters melt into a blob and re-form as the next word.
- A slow turn makes the horizon highlight slide across the surface.
- Drops merge and split on the beat.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- music and fashion
- voice and AI assistant launches
- bold openers

## Avoid

- grey flat 'metal' gradients
- glow and bloom everywhere
- small text on reflections

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

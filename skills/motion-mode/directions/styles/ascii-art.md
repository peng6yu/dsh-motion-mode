---
id: ascii-art
tier: style
kind: style
name: "ASCII Art"
zh: "字符画"
era: "1960s–today"
render: canvas
idea: "No pixels, only characters: brightness becomes glyph density, and noise resolves into the real label."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# ASCII Art · 字符画

**Idea.** No pixels, only characters: brightness becomes glyph density, and noise resolves into the real label.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| night | `#06060A` | ground |
| ink | `#FFF6DA` | characters |
| orange | `#FF6A1A` | accent |
| pink | `#FF2D8A` | accent |
| blue | `#2346E0` | accent |
| gold | `#FFC530` | accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Anton |
| text | JetBrains Mono |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Map luminance to character density along a ramp such as . , - ~ : ; = ! * # $ @.
2. Use a fixed monospaced cell of 0.6em by 1em.
3. Drive glyph and colour from the same light value.
4. Keep the cells fixed; animate by changing glyphs, not by moving cells.
5. Scrambled text always resolves into the actual final label.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Decode: random glyphs settle left to right into the headline.
- A rotating 3D form is rendered as characters.
- Interface feedback is shown as glyphs flipping.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- developer tools
- CLI and AI launches
- hacker aesthetics

## Avoid

- proportional fonts
- moving the grid
- fake text that never resolves

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

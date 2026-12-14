---
id: art-nouveau
tier: style
kind: style
name: "Art Nouveau"
zh: "新艺术运动"
era: "1890–1910"
render: canvas
idea: "No straight lines: a thick root bends gently, crosses one inflection, and curls ever tighter to a thin tip."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Art Nouveau · 新艺术运动

**Idea.** No straight lines: a thick root bends gently, crosses one inflection, and curls ever tighter to a thin tip.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| cream | `#EFE6CF` | ground |
| olive | `#4E5A34` | stems |
| sage | `#7F8F5E` | leaves |
| gold | `#C49A4A` | line accents |
| plum | `#6B3A4A` | type, flowers |
| rose | `#D9A39A` | soft fill |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Cinzel Decorative |
| text | Cormorant 500 |
| cjk | Noto Serif SC 600 |
| mono | JetBrains Mono |

## The five rules

1. No straight lines; curvature increases from root to tip.
2. Line width tapers about 10:1 from root to tip and ends in a point.
3. One gentle bend, one inflection, one tightening curl.
4. Frame text with growing vines rather than boxes.
5. Check curves by eye for steadily tightening curl toward the tip.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Vines grow along their arc length, tips springing as they finish.
- Frames are drawn as two mirrored whiplash curves.
- Music in 3/4 suits the sway.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- beauty and wellness
- tea, wine and florals
- editorial openers

## Avoid

- straight edges
- steps and sunbursts (that is Art Deco)
- uniform line width

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

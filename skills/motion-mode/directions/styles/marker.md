---
id: marker
tier: style
kind: style
name: "Marker Illustration"
zh: "马克笔手绘"
era: "1960s–today"
render: canvas
idea: "Transparent marker strokes: overlaps get darker, paper white is reserved, a dab of white adds the highlight."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Marker Illustration · 马克笔手绘

**Idea.** Transparent marker strokes: overlaps get darker, paper white is reserved, a dab of white adds the highlight.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FAF3E7` | ground |
| ink | `#2148A8` | line work |
| accent | `#E4562C` | marker colour |
| yellow | `#F2B01E` | marker colour |
| purple | `#6E52D8` | marker colour |
| kraft | `#D8CBAE` | secondary paper |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Permanent Marker |
| text | Caveat 600 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. One stroke is one layer; overlapping strokes darken the colour.
2. Reserve paper white before laying transparent colour.
3. Slower strokes leave darker ink pools at the ends.
4. Finish with a few opaque white highlights.
5. Lines are drawn, not traced: slight wobble, confident speed.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Strokes draw on at hand speed, darker where they overlap.
- Fills are laid as parallel strokes, not flood fills.
- Highlights pop in last.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- explainers and how-tos
- food and lifestyle
- friendly product stories

## Avoid

- flood fills
- perfectly uniform lines
- too many colours

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

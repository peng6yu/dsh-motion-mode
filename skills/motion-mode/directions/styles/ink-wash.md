---
id: ink-wash
tier: style
kind: style
name: "Ink Wash"
zh: "水墨"
era: "Tang dynasty–today"
render: canvas
idea: "Ink density is hierarchy, empty paper is composition, one vermilion seal says yes."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Ink Wash · 水墨

**Idea.** Ink density is hierarchy, empty paper is composition, one vermilion seal says yes.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F2EDE1` | xuan paper ground |
| ink | `#141413` | ink in five densities |
| vermilion | `#C8372D` | seal and confirmation only |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Ma Shan Zheng |
| text | Noto Serif SC 500 |
| cjk | Noto Serif SC |
| mono | JetBrains Mono |

## The five rules

1. Express hierarchy with ink density, from dense black to pale wash.
2. Brush width and dry strokes carry the energy; vary them within one stroke.
3. Leave at least a third of the frame empty.
4. Vermilion appears only as a seal or a confirm action.
5. Interface actions borrow ink: a drop, an expanding wash, a stamp.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- An ink drop lands and blooms outward as the transition.
- Strokes are written in stroke order at brush speed.
- The seal stamps last with a small press-and-lift.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- tea, culture and lifestyle
- Chinese brand stories
- calm openers

## Avoid

- many colours
- filling the frame
- digital glow or airbrushed blur
- running cursive faces whose characters read as other characters

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

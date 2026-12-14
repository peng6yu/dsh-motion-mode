---
id: new-wave
tier: style
kind: style
name: "New Wave Typography"
zh: "新浪潮"
era: "1970s–1980s"
render: canvas
idea: "Break the Swiss grid on purpose: overprint sheets, step letters, stretch tracking and shift blocks."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# New Wave Typography · 新浪潮

**Idea.** Break the Swiss grid on purpose: overprint sheets, step letters, stretch tracking and shift blocks.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#E6E2DA` | ground |
| ink | `#141414` | type |
| magenta | `#EC1C8C` | overprint sheet |
| cyan | `#12A8D8` | overprint sheet |
| yellow | `#FFD21F` | overprint sheet |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Archivo 800, extreme tracking |
| text | Inter 500 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Multiply colour sheets and keep each sheet's outline visible.
2. Step letters down by a quarter of their height to give reading a direction.
3. Let the same word travel from overlapping to very wide tracking.
4. Shift blocks and images but keep their edges on a 12-column grid.
5. Rotate the halftone grid 45 degrees and vary dot size for tone.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- A new colour sheet slides in and multiplies over the last.
- The camera passes through the counter of an O.
- Halftone dots grow to fill the screen, then snap into registration.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- design and culture events
- music and posters
- typographic launches

## Avoid

- neat centred type
- a single colour
- breaking the grid with no grid left

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

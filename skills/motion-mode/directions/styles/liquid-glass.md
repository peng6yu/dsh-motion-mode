---
id: liquid-glass
tier: style
kind: style
name: "Liquid Glass"
zh: "液态玻璃"
era: "2013–today"
render: canvas
idea: "Glass does not glow; it bends what is behind it, and only at the edge."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Liquid Glass · 液态玻璃

**Idea.** Glass does not glow; it bends what is behind it, and only at the edge.

**Render tier — `canvas`.** Needs one Canvas 2D layer for its signature material (grids, curves, ink, particles). Keep type in HTML above it.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F3F2EE` | light ground |
| ink | `#0B0C10` | text and dark content |
| orange | `#FF5A1F` | content behind the glass |
| pink | `#FF2E7E` | content behind the glass |
| blue | `#2E4BFF` | content behind the glass |
| mint | `#2BD9A0` | content behind the glass |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Inter 700, tight tracking |
| text | Inter 500 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Bend, don't blur: displace only in the bevel ring and magnify the centre 3–6%; the background stays sharp.
2. Thickness is hierarchy: rows thin, buttons medium, sheets and players thickest.
3. Glass is for controls floating over content only; never glass on glass, never content cards of glass.
4. Pieces closer than about 24 px merge with a neck; a button growing into a menu is one continuous shape.
5. Pick text colour from the luminance behind the glass and keep 4.5:1 contrast.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Controls morph continuously (button to menu, bar shrinking on scroll).
- Two drops merge through a neck and split again.
- Labels flip between black and white as darker content passes under them.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- app and OS feature launches
- UI walkthroughs
- consumer tech

## Avoid

- frosted blur plus white border (that is 2020 glassmorphism)
- glass content cards
- unreadable text over busy content

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

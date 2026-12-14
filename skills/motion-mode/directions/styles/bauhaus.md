---
id: bauhaus
tier: style
kind: style
name: "Bauhaus"
zh: "包豪斯"
era: "1919–1933"
render: css
idea: "Circle, square, triangle and three primaries: beauty as a rule you can teach."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Bauhaus · 包豪斯

**Idea.** Circle, square, triangle and three primaries: beauty as a rule you can teach.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F0E9DA` | ground, about half the frame |
| ink | `#161514` | rules, type |
| blue | `#1F4FA3` | large shape |
| red | `#DB3A26` | lead shape, one per scene |
| yellow | `#F2B419` | small accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Jost 700, lowercase |
| text | Jost 500 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Compose with two to four primitives: circle, square, triangle and their halves.
2. Flat red, yellow and blue on paper with black; one primary leads each scene.
3. Headlines in a bold geometric sans, set lowercase.
4. Balance big against small off-centre; empty paper is a shape too.
5. Snap edges to a grid and show structure with thick black bars.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Shapes slide in along one axis and lock to grid lines on the beat.
- A circle rolls, a square drops flat, a triangle tips over its corner.
- Colour fields wipe across with a hard straight edge, never a fade.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- education
- brand intros
- design-led product launches

## Avoid

- gradients
- drop shadows
- centred symmetric layouts
- more than three hues

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

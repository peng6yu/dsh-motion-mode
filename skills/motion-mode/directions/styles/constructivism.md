---
id: constructivism
tier: style
kind: style
name: "Constructivism"
zh: "构成主义"
era: "1917–1932"
render: css
idea: "Turn the axis 30 degrees and the page starts charging forward."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Constructivism · 构成主义

**Idea.** Turn the axis 30 degrees and the page starts charging forward.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#ECE4D2` | aged paper ground |
| ink | `#161412` | bars, circles, type |
| red | `#D3261C` | the main action only |
| grey | `#8F897D` | halftone |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Oswald 700, caps |
| text | Oswald 500 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Work on a main axis at -30 degrees with a perpendicular secondary axis; captions stay horizontal.
2. Red and black on warm paper; red is reserved for the main action.
3. Assemble wedges, circles and heavy bars as connected machine parts with sharp corners.
4. Crop a photo to one telling detail and lock it into the geometry.
5. Scale the key word until it breaks the frame; use real letters, never fake Cyrillic.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Elements fire along the diagonal and stamp in on the beat with a 2-frame overshoot.
- A red wedge pierces a black circle as the hero beat.
- Scene changes are diagonal slashes along the secondary axis.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- manifestos
- launch hype
- calls to action
- sports and events

## Avoid

- horizontal-only layouts
- soft colours
- rounded corners
- political imagery

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

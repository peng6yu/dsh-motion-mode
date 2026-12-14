---
id: neo-brutalism
tier: style
kind: style
name: "Neo-Brutalism"
zh: "新粗野主义"
era: "2021–today"
render: css
idea: "Black borders everywhere and a shadow that is a solid black offset: pressing means sliding onto the shadow."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Neo-Brutalism · 新粗野主义

**Idea.** Black borders everywhere and a shadow that is a solid black offset: pressing means sliding onto the shadow.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FFF6E5` | warm ground |
| ink | `#000000` | borders, shadows, text |
| white | `#FFFFFF` | cards |
| yellow | `#FFD23F` | the most important block |
| pink | `#FF8FD6` | pressed / selected |
| lime | `#B8F15A` | success |
| blue | `#7AA2FF` | info |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Archivo 900 |
| text | Space Grotesk 500 |
| cjk | Noto Sans SC 900 |
| mono | Space Mono |

## The five rules

1. 3–4 px solid black border on every card, button, input, image and tag; one radius only.
2. Hard shadow with zero blur: 4 px for buttons, 8 px for cards; longer shadow means higher in the hierarchy.
3. Flat fills, no gradients; at most three fills per screen and the brightest goes to the key block.
4. Show the structure: dot-grid ground, visible dividers, monospaced numbers, 8 px spacing.
5. Tilt exactly one sticker or badge by 2–6 degrees.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Buttons press by moving onto their shadow (shadow goes to 0) on the beat.
- Cards slam in and land with a 1-frame squash.
- Every slam and press lands on a beat or half-beat.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- SaaS and developer tools
- product UI walkthroughs
- launch announcements

## Avoid

- blur
- gradients
- soft neumorphic emboss
- mixed corner radii

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

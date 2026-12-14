---
id: pop-art
tier: style
kind: style
name: "Pop Art"
zh: "波普艺术"
era: "1956–1970"
render: css
idea: "Dots instead of gradients, thick ink around every colour: everyday objects on the gallery wall."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Pop Art · 波普艺术

**Idea.** Dots instead of gradients, thick ink around every colour: everyday objects on the gallery wall.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FFF4DC` | newsprint ground |
| yellow | `#FFD31A` | bursts, caption boxes |
| red | `#E62E2D` | sound words, dots |
| blue | `#1E5BC6` | large fields |
| ink | `#111111` | outline, hard shadow |
| magenta | `#F0458E` | screen-print misprint accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Bangers |
| text | Archivo 600 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Tone comes from dot size on a fixed spacing, never a blurred gradient.
2. Every colour area is enclosed by one consistent bold ink line with a hard offset shadow.
3. Flat red, yellow and blue with black and white; pink or cyan only as accents.
4. Repeat one image in a grid and recolour each copy instead of redrawing it.
5. Short loud words go in bursts; readable details go in calm speech or caption boxes.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- A grid of the same product recolours cell by cell on the beat.
- Sound words punch in at 150% and settle with overshoot.
- Halftone dots grow to fill the frame as the transition.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- consumer product promos
- offers
- social hooks

## Avoid

- photographic gradients
- thin lines
- long sentences in bursts
- real comic characters or mascots

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

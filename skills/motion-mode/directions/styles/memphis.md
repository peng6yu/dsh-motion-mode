---
id: memphis
tier: style
kind: style
name: "Memphis"
zh: "孟菲斯"
era: "1980–1988"
render: css
idea: "One colour per block, a black outline, a little tilt: ordinary things made fun."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Memphis · 孟菲斯

**Idea.** One colour per block, a black outline, a little tilt: ordinary things made fun.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FDF6EC` | ground |
| pink | `#FF7EB6` | candy block |
| yellow | `#FFD23F` | candy block |
| teal | `#22C3B5` | candy block |
| blue | `#2D4BFF` | candy block |
| red | `#FF5A36` | small accent |
| ink | `#111111` | outline, hard shadow, pattern |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Fredoka 700 |
| text | Fredoka 500 |
| cjk | Noto Sans SC 900 |
| mono | JetBrains Mono |

## The five rules

1. Build from circles, triangles, half circles and squiggles.
2. One flat candy colour per block; neighbours clearly different.
3. Black patterns (dots, squiggles, confetti) on large areas only; text sits on a quiet ground.
4. Tilt decorative pieces by 6, 12 or 18 degrees; dates, prices and body text stay level.
5. Outline everything in black with a hard offset shadow and zero blur.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Blocks drop, squash about 24% on landing and spring back from their base.
- Squiggles draw on like a tube being squeezed.
- Background colour hands over with a wavy-edged sweep.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- consumer apps
- kids and lifestyle
- sales and offers
- playful explainers

## Avoid

- gradients
- soft shadows
- thin outlines
- tilted body text

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

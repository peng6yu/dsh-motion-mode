---
id: risograph
tier: style
kind: style
name: "Risograph"
zh: "孔版印刷"
era: "1946–today"
render: css
idea: "Two to four spot inks on breathing paper; the slight misregistration is the machine's accent."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Risograph · 孔版印刷

**Idea.** Two to four spot inks on breathing paper; the slight misregistration is the machine's accent.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F3ECDB` | uncoated paper |
| pink | `#FF48B0` | fluorescent ink |
| teal | `#00838A` | ink |
| yellow | `#FFB511` | ink |
| black | `#000000` | small type only |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Archivo 800 |
| text | Space Mono |
| cjk | Noto Sans SC 700 |
| mono | Space Mono |

## The five rules

1. Choose two to four inks first; fluorescent pink is the signature.
2. Overlap inks with multiply so the overlap becomes a third colour.
3. Offset each ink layer by a few pixels; the miss is intentional.
4. Tint with dots or grain, never with opacity.
5. Keep a paper grain over everything.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Each ink layer slides in separately, then snaps into near-registration.
- One new sheet per beat, like pages coming off the drum.
- Grain is re-seeded every 2–3 frames so the paper breathes.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- zines and newsletters
- indie brands
- event posters
- creator content

## Avoid

- CMYK-looking full colour
- clean vector perfection
- soft drop shadows

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

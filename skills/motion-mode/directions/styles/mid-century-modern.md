---
id: mid-century-modern
tier: style
kind: style
name: "Mid-Century Modern"
zh: "中世纪现代"
era: "1945–1965"
render: css
idea: "Scissors instead of rulers: every piece is a cut paper sheet you could pick up, and its shadow is its height."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Mid-Century Modern · 中世纪现代

**Idea.** Scissors instead of rulers: every piece is a cut paper sheet you could pick up, and its shadow is its height.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#FBF3E3` | warm ground, about 40% |
| tomato | `#F2542D` | cut paper |
| sun | `#FFC62E` | cut paper |
| pink | `#F57AA8` | cut paper |
| turquoise | `#1FB3A6` | cut paper |
| cobalt | `#2F6BD8` | small doses |
| ink | `#1E1B19` | type and thin lines only |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Jost 600 |
| text | Jost 400 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Edges wobble by 1–1.6 px like scissor cuts; corners stay sharp; each piece tilts within ±3 degrees.
2. Shadow equals height: a sheet lifted h px casts an offset of (0.5h, h) with blur about 0.4h.
3. Where two inks overlap, multiply them, light over dark only.
4. Use atomic-age shapes: kidney, boomerang, starburst, orbit, ball-and-stick.
5. Warm paper plus candy colours in small doses; ink only for type.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Paper sheets are lifted (shadow grows), moved and set down (shadow shrinks).
- The same set of sheets flips over to become the next scene.
- Pressed elements drop to zero height.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- lifestyle and home
- food and travel
- warm brand stories

## Avoid

- perfect vector edges
- gradients
- neon
- black fills

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

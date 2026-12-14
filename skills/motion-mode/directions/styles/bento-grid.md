---
id: bento-grid
tier: style
kind: layout
name: "Bento Grid"
zh: "便当盒布局"
era: "2020s–today"
render: css
idea: "One idea per card; size is hierarchy; one gap, one radius."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Bento Grid · 便当盒布局

**Idea.** One idea per card; size is hierarchy; one gap, one radius.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| night | `#000000` | ground (dark) |
| card | `#161618` | card |
| text | `#F5F5F7` | text |
| muted | `#86868B` | secondary text |
| orange | `#FF8A1F` | accent |
| pink | `#FF2D6F` | accent |
| violet | `#A63DFF` | accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Inter 600, tracking -0.045em |
| text | Inter 500 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Each card holds one number, image or short message.
2. One hero card spans 2x2; supporting cards are 1x1, 2x1 or 1x2.
3. One gap value everywhere (20 px is a good start).
4. One corner system; nested radius = outer radius minus padding.
5. Rows and columns align; reflow cards for small screens instead of shrinking.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Cards rise into their cells one by one, hero first.
- The camera dives into one card, which becomes the next scene.
- Numbers count up inside their cards on the beat.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- feature round-ups
- spec sheets
- year-in-review and stats

## Avoid

- two ideas in one card
- mixed gaps
- mixed corner radii

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

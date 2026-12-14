---
id: masonry
tier: style
kind: layout
name: "Masonry"
zh: "瀑布流布局"
era: "2009–today"
render: css
idea: "Equal widths, natural heights, and each new card drops into the shortest column."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Masonry · 瀑布流布局

**Idea.** Equal widths, natural heights, and each new card drops into the shortest column.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F2EFE9` | ground |
| card | `#FFFFFF` | card |
| ink | `#141414` | text |
| muted | `#6F6A62` | secondary text |
| accent | `#F2462E` | accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Instrument Serif |
| text | Inter 500 |
| cjk | Noto Sans SC 500 |
| mono | JetBrains Mono |

## The five rules

1. Card widths are equal; heights follow the content.
2. Place each new card in the shortest column, ties left to right.
3. Horizontal and vertical gaps are equal.
4. Keep each image's original aspect ratio.
5. Reserve each card's height before its media loads.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Cards fall into the shortest column in source order.
- The whole wall scrolls slowly upward.
- One card lifts out and expands to full frame.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- galleries and portfolios
- template and inspiration feeds
- user-generated content

## Avoid

- cropping everything square
- unequal gaps
- layout jumps

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

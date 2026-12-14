---
id: swiss
tier: style
kind: style
name: "Swiss Style"
zh: "瑞士国际主义"
era: "1950–1970"
render: css
idea: "One grid, one sans serif, one red: layout as a problem you can calculate."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Swiss Style · 瑞士国际主义

**Idea.** One grid, one sans serif, one red: layout as a problem you can calculate.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| paper | `#F5F4F0` | ground |
| ink | `#111111` | type |
| red | `#E30613` | one block or one word |
| grey | `#7A7A78` | secondary text |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Arimo 700 (Helvetica-metric stand-in) |
| text | Arimo 400 |
| cjk | Noto Sans SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Lay down a 12-column modular grid before anything else; every edge sits on it.
2. One sans-serif family; hierarchy only through size and weight.
3. Flush left, ragged right.
4. One headline or one red block leads; balance it with generous white space.
5. Facts first: no decoration inside the information hierarchy.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- Grid lines draw first, then type snaps into the cells.
- Large numerals slide by whole columns.
- Cuts are hard; the only colour change is the red block arriving.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- data stories
- reports
- B2B launches
- event announcements

## Avoid

- centred text blocks
- several typefaces
- ornament
- tilted text

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.

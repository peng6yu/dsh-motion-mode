---
id: art-deco
tier: style
kind: style
name: "Art Deco"
zh: "装饰艺术"
era: "1925–1939"
render: css
idea: "Draw a central axis first; steps, sunbursts and triple lines grow out of it in mirrored pairs; gold is only for lines."
source: openmotion library/skills/openmotion-design-styles (Apache-2.0)
---

# Art Deco · 装饰艺术

**Idea.** Draw a central axis first; steps, sunbursts and triple lines grow out of it in mirrored pairs; gold is only for lines.

**Render tier — `css`.** Builds in HTML/CSS/SVG. No extra layer needed.

## Palette (binding)

| token | hex | job |
| --- | --- | --- |
| onyx | `#0E0D0B` | ground |
| gold | `#C9A45A` | thin lines, large titles, the one pressed block |
| gold-light | `#F2DC9C` | highlight on gold |
| ivory | `#F1E7D2` | body text |
| emerald | `#0E4A3C` | second ground |
| lacquer | `#9E2B25` | small accent |

Paint only these colours, the user's brand colours, and nothing else. List every painted hex in
`plan.json → colors` so `motion.mjs check` can see it.

## Type

| slot | face |
| --- | --- |
| display | Poiret One, wide tracking |
| text | Jost 500 caps, 0.25em tracking |
| cjk | Noto Serif SC 700 |
| mono | JetBrains Mono |

## The five rules

1. Draw one vertical axis and mirror layout, ornaments and buttons around it in pairs.
2. Masses step narrower as they rise; corners are cut in two steps, never rounded.
3. Hide the light behind the subject and radiate 18–24 thin rays over 180 degrees.
4. One line becomes three: one thick, two thin, gap about three times the thick line.
5. Gold only for lines, big titles and a single solid block; large areas stay onyx or emerald.

Each rule is a layout constraint before it is an animation. A scene "demonstrates" a rule when the
constraint is visible in a still frame, not when the narration mentions it.

## Signature motion

- One continuous camera that only pushes, rises or pulls back, never shakes.
- Light runs along the triple lines from the axis outward.
- Towers and ornaments rise in mirrored pairs, centre first.

Prefer these physical moves over opacity fades. A fade alone is never this style's move.

## Fits

- premium launches
- awards and galas
- hospitality and luxury

## Avoid

- plant curves (that is Art Nouveau)
- large gold fills
- asymmetry
- camera shake

## Provenance

Card data lifted from OpenMotion's `openmotion-design-styles` library Skill (Apache-2.0), which in turn
studied the open design-style library `guanmo-ai/design-style`. Prose here is motion-mode's own; no
source code, images, templates or films were copied.
